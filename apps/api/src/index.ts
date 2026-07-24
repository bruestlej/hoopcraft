import { config as loadEnv } from 'dotenv';
import { resolve } from 'path';
loadEnv({ path: resolve(__dirname, '../../../.env') });
loadEnv();
import Fastify from 'fastify';
import cors from '@fastify/cors';
import { PLAYS, PLAY_COUNT, buildQuizRound, getPlayById, searchPlays, type PlayCategory } from '@hoopcraft/shared';
import { z } from 'zod';
import { getSupabaseAdmin, hasSupabase } from './supabase';
import { verifyUser } from './auth';

const port = Number(process.env.PORT ?? 4000);

async function main() {
  const app = Fastify({ logger: true });

  await app.register(cors, {
    origin: process.env.API_CORS_ORIGIN ?? true,
  });

  app.get('/health', async () => ({
    ok: true,
    service: 'hoopcraft-api',
    plays: PLAY_COUNT,
    supabase: hasSupabase(),
  }));

  app.get('/plays', async (req) => {
    const q = z.object({ q: z.string().optional(), category: z.string().optional() }).parse(req.query);
    let items = q.q ? searchPlays(q.q) : PLAYS;
    if (q.category) items = items.filter((p) => p.category === q.category);
    return { items, total: items.length };
  });

  app.get('/plays/:idOrSlug', async (req, reply) => {
    const { idOrSlug } = req.params as { idOrSlug: string };
    const play =
      getPlayById(idOrSlug) ??
      PLAYS.find((p) => p.slug === idOrSlug);
    if (!play) return reply.code(404).send({ error: 'Play not found' });
    return { play };
  });

  app.get('/quiz/round', async (req) => {
    const q = z
      .object({
        count: z.coerce.number().min(1).max(20).default(8),
        categories: z.string().optional(),
        difficulty: z.enum(['intro', 'intermediate', 'advanced', 'all']).optional(),
      })
      .parse(req.query);
    const categories = q.categories
      ? (q.categories
          .split(',')
          .map((c) => c.trim())
          .filter(Boolean) as PlayCategory[])
      : undefined;
    return {
      questions: buildQuizRound({
        count: q.count,
        categories,
        difficulty: q.difficulty,
      }),
    };
  });

  app.post('/quiz/submit', async (req, reply) => {
    const body = z
      .object({
        playId: z.string(),
        answer: z.string(),
        correctAnswer: z.string(),
      })
      .parse(req.body);

    const correct = body.answer.trim().toLowerCase() === body.correctAnswer.trim().toLowerCase();
    const user = await verifyUser(req.headers.authorization);

    if (user && hasSupabase()) {
      const sb = getSupabaseAdmin();
      await sb.from('quiz_attempts').insert({
        user_id: user.id,
        play_id: body.playId,
        correct,
        answer: body.answer,
      });

      const { data: existing } = await sb
        .from('user_progress')
        .select('*')
        .eq('user_id', user.id)
        .eq('play_id', body.playId)
        .maybeSingle();

      const quizAttempts = (existing?.quiz_attempts ?? 0) + 1;
      const quizCorrect = (existing?.quiz_correct ?? 0) + (correct ? 1 : 0);
      const mastery = Math.min(100, Math.round((quizCorrect / Math.max(quizAttempts, 1)) * 100));

      await sb.from('user_progress').upsert({
        user_id: user.id,
        play_id: body.playId,
        quiz_attempts: quizAttempts,
        quiz_correct: quizCorrect,
        mastery,
        views: existing?.views ?? 0,
        last_studied_at: new Date().toISOString(),
      });
    }

    return { correct, masteryDelta: correct ? 10 : 0 };
  });

  app.post('/progress/view', async (req, reply) => {
    const body = z.object({ playId: z.string() }).parse(req.body);
    const user = await verifyUser(req.headers.authorization);
    if (!user) return reply.code(401).send({ error: 'Unauthorized' });
    if (!hasSupabase()) return { ok: true, offline: true };

    const sb = getSupabaseAdmin();
    const { data: existing } = await sb
      .from('user_progress')
      .select('*')
      .eq('user_id', user.id)
      .eq('play_id', body.playId)
      .maybeSingle();

    await sb.from('user_progress').upsert({
      user_id: user.id,
      play_id: body.playId,
      views: (existing?.views ?? 0) + 1,
      quiz_attempts: existing?.quiz_attempts ?? 0,
      quiz_correct: existing?.quiz_correct ?? 0,
      mastery: existing?.mastery ?? 0,
      last_studied_at: new Date().toISOString(),
    });

    return { ok: true };
  });

  app.get('/progress/me', async (req, reply) => {
    const user = await verifyUser(req.headers.authorization);
    if (!user) return reply.code(401).send({ error: 'Unauthorized' });
    if (!hasSupabase()) return { items: [], offline: true };

    const sb = getSupabaseAdmin();
    const { data, error } = await sb.from('user_progress').select('*').eq('user_id', user.id);
    if (error) return reply.code(500).send({ error: error.message });
    return { items: data ?? [] };
  });

  await app.listen({ port, host: '0.0.0.0' });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
