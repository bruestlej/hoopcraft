import { config as loadEnv } from 'dotenv';
import { resolve } from 'path';
// Local monorepo .env (no-op on Vercel where platform env vars are injected)
loadEnv({ path: resolve(__dirname, '../../../.env') });
loadEnv();
import Fastify from 'fastify';
import cors from '@fastify/cors';
import { PLAYS, PLAY_COUNT, buildQuizRound, getPlayById, presentPlay, searchPlays, type PlayCategory } from '@hoopcraft/shared';
import { z } from 'zod';
import { getSupabaseAdmin, hasSupabase } from './supabase';
import { verifyUser } from './auth';
import { resolveCorsOrigin } from './cors';
import {
  getQuizRoundsToday,
  incrementQuizRoundsToday,
  resolveEntitlement,
} from './entitlements';
import { handleRevenueCatWebhook, verifyRevenueCatAuth } from './revenuecatWebhook';

const port = Number(process.env.PORT ?? 4000);
const BODY_LIMIT = Number(process.env.API_BODY_LIMIT ?? 64 * 1024);

async function main() {
  const app = Fastify({
    logger: true,
    bodyLimit: BODY_LIMIT,
    trustProxy: true,
  });

  await app.register(cors, {
    origin: resolveCorsOrigin(process.env.API_CORS_ORIGIN),
    methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Authorization', 'Content-Type'],
    maxAge: 86400,
  });

  app.addHook('onSend', async (_req, reply, payload) => {
    reply.header('X-Content-Type-Options', 'nosniff');
    reply.header('Referrer-Policy', 'no-referrer');
    reply.header('X-Frame-Options', 'DENY');
    reply.header('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
    if (!reply.getHeader('Cache-Control')) {
      reply.header('Cache-Control', 'no-store');
    }
    return payload;
  });

  app.setErrorHandler((err, req, reply) => {
    if (err instanceof z.ZodError) {
      return reply.code(400).send({ error: 'Invalid request', issues: err.issues.length });
    }
    const status = typeof (err as { statusCode?: number }).statusCode === 'number'
      ? (err as { statusCode: number }).statusCode
      : 500;
    if (status >= 500) req.log.error(err);
    else req.log.warn(err);
    const message =
      status >= 500
        ? 'Internal server error'
        : ((err as { message?: string }).message ?? 'Request failed');
    return reply.code(status).send({ error: message });
  });

  app.get('/health', async () => ({
    ok: true,
    service: 'hoopcraft-api',
    plays: PLAY_COUNT,
    supabase: hasSupabase(),
  }));

  app.get('/me/entitlement', async (req) => {
    const user = await verifyUser(req.headers.authorization);
    return resolveEntitlement(user?.id ?? null);
  });

  // Browser GET is not the webhook; POST-only. Handy for dashboard URL checks.
  app.get('/webhooks/revenuecat', async () => ({
    ok: true,
    message: 'RevenueCat webhook endpoint. Use POST with Authorization.',
  }));

  app.post('/webhooks/revenuecat', async (req, reply) => {
    if (!verifyRevenueCatAuth(req.headers.authorization)) {
      return reply.code(401).send({ error: 'Unauthorized' });
    }
    try {
      const result = await handleRevenueCatWebhook(
        req.body as {
          api_version?: string;
          event?: {
            type?: string;
            id?: string;
            app_user_id?: string;
            original_app_user_id?: string;
            product_id?: string;
            entitlement_ids?: string[] | null;
            expiration_at_ms?: number | null;
            store?: string | null;
            transaction_id?: string | null;
            original_transaction_id?: string | null;
            environment?: string | null;
          };
        },
      );
      // Always 200 once auth passes so RC does not retry forever on skipped test events.
      if (!result.ok && result.skipped === 'supabase_unavailable') {
        return reply.code(503).send(result);
      }
      return result;
    } catch (err) {
      req.log.error(err);
      return reply.code(500).send({ error: 'Webhook processing failed' });
    }
  });

  /** Dev/test only: grant Pro. Requires ALLOW_DEV_ENTITLEMENT_GRANT=true */
  app.post('/me/entitlement/dev-grant', async (req, reply) => {
    if (process.env.ALLOW_DEV_ENTITLEMENT_GRANT !== 'true') {
      return reply.code(404).send({ error: 'Not found' });
    }
    const user = await verifyUser(req.headers.authorization);
    if (!user) return reply.code(401).send({ error: 'Unauthorized' });
    if (!hasSupabase()) return reply.code(503).send({ error: 'Unavailable' });

    const body = z
      .object({
        days: z.number().int().min(1).max(365).default(30),
        productId: z.string().default('hoopcraft_pro_promo'),
      })
      .parse(req.body ?? {});

    const expires = new Date(Date.now() + body.days * 86400000).toISOString();
    const sb = getSupabaseAdmin();
    await sb.from('entitlements').upsert({
      user_id: user.id,
      entitlement: 'pro',
      status: 'active',
      store: 'promo',
      product_id: body.productId,
      expires_at: expires,
      will_renew: false,
      updated_at: new Date().toISOString(),
    });

    return resolveEntitlement(user.id);
  });

  app.get('/plays', async (req) => {
    const user = await verifyUser(req.headers.authorization);
    const entitlement = await resolveEntitlement(user?.id ?? null);
    const q = z
      .object({
        q: z.string().optional(),
        category: z.string().optional(),
        /** When true, only return unlocked plays for free users. */
        unlockedOnly: z
          .union([z.literal('1'), z.literal('true'), z.literal('0'), z.literal('false')])
          .optional(),
      })
      .parse(req.query);

    let items = q.q ? searchPlays(q.q) : PLAYS;
    if (q.category) items = items.filter((p) => p.category === q.category);

    const unlockedOnly = q.unlockedOnly === '1' || q.unlockedOnly === 'true';
    if (!entitlement.isPro && unlockedOnly) {
      const free = new Set(entitlement.freePlayIds);
      items = items.filter((p) => free.has(p.id));
    }

    const presented = items.map((p) => presentPlay(p, entitlement.isPro));
    return {
      plan: entitlement.plan,
      isPro: entitlement.isPro,
      freePlayIds: entitlement.freePlayIds,
      items: presented,
      total: presented.length,
      catalogTotal: PLAY_COUNT,
    };
  });

  app.get('/plays/:idOrSlug', async (req, reply) => {
    const user = await verifyUser(req.headers.authorization);
    const entitlement = await resolveEntitlement(user?.id ?? null);
    const { idOrSlug } = req.params as { idOrSlug: string };
    const play =
      getPlayById(idOrSlug) ??
      PLAYS.find((p) => p.slug === idOrSlug);
    if (!play) return reply.code(404).send({ error: 'Play not found' });
    return {
      plan: entitlement.plan,
      isPro: entitlement.isPro,
      play: presentPlay(play, entitlement.isPro),
    };
  });

  app.get('/quiz/round', async (req, reply) => {
    const user = await verifyUser(req.headers.authorization);
    const entitlement = await resolveEntitlement(user?.id ?? null);
    const q = z
      .object({
        count: z.coerce.number().min(1).max(20).default(8),
        categories: z.string().optional(),
        difficulty: z.enum(['intro', 'intermediate', 'advanced', 'all']).optional(),
      })
      .parse(req.query);

    if (!entitlement.isPro) {
      if (user) {
        const used = await getQuizRoundsToday(user.id);
        if (used >= entitlement.freeQuizRoundsPerDay) {
          return reply.code(402).send({
            error: 'Free daily Call It limit reached',
            code: 'FREE_QUIZ_LIMIT',
            used,
            limit: entitlement.freeQuizRoundsPerDay,
          });
        }
      }
    }

    const categories = q.categories
      ? (q.categories
          .split(',')
          .map((c) => c.trim())
          .filter(Boolean) as PlayCategory[])
      : undefined;

    const count = entitlement.isPro
      ? q.count
      : Math.min(q.count, entitlement.freeQuizMaxQuestions);

    const questions = buildQuizRound({
      count,
      categories,
      difficulty: entitlement.isPro ? q.difficulty : 'intro',
      playIds: entitlement.isPro ? undefined : entitlement.freePlayIds,
    });

    if (!entitlement.isPro && user && questions.length) {
      await incrementQuizRoundsToday(user.id);
    }

    return {
      plan: entitlement.plan,
      isPro: entitlement.isPro,
      questions,
      freeQuizMaxQuestions: entitlement.freeQuizMaxQuestions,
      freeQuizRoundsPerDay: entitlement.freeQuizRoundsPerDay,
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
    const entitlement = user ? await resolveEntitlement(user.id) : await resolveEntitlement(null);

    if (user && hasSupabase() && entitlement.isPro) {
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

    return { correct, masteryDelta: correct ? 10 : 0, cloudSynced: Boolean(user && entitlement.isPro) };
  });

  app.post('/progress/view', async (req, reply) => {
    const body = z.object({ playId: z.string() }).parse(req.body);
    const user = await verifyUser(req.headers.authorization);
    if (!user) return reply.code(401).send({ error: 'Unauthorized' });
    if (!hasSupabase()) return { ok: true, offline: true };

    const entitlement = await resolveEntitlement(user.id);
    if (!entitlement.isPro) {
      return reply.code(402).send({
        error: 'Cloud progress sync requires HoopCraft Pro',
        code: 'PRO_REQUIRED',
      });
    }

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

    const entitlement = await resolveEntitlement(user.id);
    if (!entitlement.isPro) {
      return {
        items: [],
        plan: 'free' as const,
        isPro: false,
        cloudSync: false,
      };
    }

    const sb = getSupabaseAdmin();
    const { data, error } = await sb.from('user_progress').select('*').eq('user_id', user.id);
    if (error) return reply.code(500).send({ error: error.message });
    return { items: data ?? [], plan: 'pro' as const, isPro: true, cloudSync: true };
  });

  /** Merge client progress into the account (max views / richer quiz history). */
  app.post('/progress/sync', async (req, reply) => {
    const user = await verifyUser(req.headers.authorization);
    if (!user) return reply.code(401).send({ error: 'Unauthorized' });
    if (!hasSupabase()) return { ok: true, offline: true };

    const entitlement = await resolveEntitlement(user.id);
    if (!entitlement.isPro) {
      return reply.code(402).send({
        error: 'Cloud progress sync requires HoopCraft Pro',
        code: 'PRO_REQUIRED',
      });
    }

    const body = z
      .object({
        items: z
          .array(
            z.object({
              playId: z.string(),
              views: z.number().int().min(0).optional(),
              quizAttempts: z.number().int().min(0).optional(),
              quizCorrect: z.number().int().min(0).optional(),
              mastery: z.number().int().min(0).max(100).optional(),
              lastStudiedAt: z.string().nullable().optional(),
            }),
          )
          .max(200),
      })
      .parse(req.body);

    const sb = getSupabaseAdmin();
    for (const item of body.items) {
      const { data: existing } = await sb
        .from('user_progress')
        .select('*')
        .eq('user_id', user.id)
        .eq('play_id', item.playId)
        .maybeSingle();

      const incomingAttempts = item.quizAttempts ?? 0;
      const incomingCorrect = Math.min(item.quizCorrect ?? 0, incomingAttempts);
      const existingAttempts = existing?.quiz_attempts ?? 0;
      const existingCorrect = existing?.quiz_correct ?? 0;

      let quiz_attempts = existingAttempts;
      let quiz_correct = existingCorrect;
      if (
        incomingAttempts > existingAttempts ||
        (incomingAttempts === existingAttempts && incomingCorrect > existingCorrect)
      ) {
        quiz_attempts = incomingAttempts;
        quiz_correct = incomingCorrect;
      }

      const mastery =
        quiz_attempts > 0
          ? Math.min(100, Math.round((quiz_correct / quiz_attempts) * 100))
          : Math.max(existing?.mastery ?? 0, item.mastery ?? 0);

      const existingAt = existing?.last_studied_at
        ? Date.parse(existing.last_studied_at)
        : 0;
      const incomingAt = item.lastStudiedAt ? Date.parse(item.lastStudiedAt) : 0;

      await sb.from('user_progress').upsert({
        user_id: user.id,
        play_id: item.playId,
        views: Math.max(existing?.views ?? 0, item.views ?? 0),
        quiz_attempts,
        quiz_correct,
        mastery,
        last_studied_at:
          incomingAt >= existingAt
            ? (item.lastStudiedAt ?? existing?.last_studied_at ?? new Date().toISOString())
            : (existing?.last_studied_at ?? item.lastStudiedAt ?? new Date().toISOString()),
      });
    }

    return { ok: true, synced: body.items.length };
  });

  app.delete('/account', async (req, reply) => {
    const user = await verifyUser(req.headers.authorization);
    if (!user) return reply.code(401).send({ error: 'Unauthorized' });
    if (!hasSupabase()) return reply.code(503).send({ error: 'Account deletion unavailable' });

    const sb = getSupabaseAdmin();
    // Cascades remove profiles, user_progress, and quiz_attempts via FK on auth.users.
    const { error } = await sb.auth.admin.deleteUser(user.id);
    if (error) return reply.code(500).send({ error: error.message });
    return { ok: true };
  });

  await app.listen({ port, host: '0.0.0.0' });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
