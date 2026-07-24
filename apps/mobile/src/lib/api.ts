import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  PLAYS,
  buildQuizRound,
  getPlayBySlug,
  searchPlays,
  type Play,
  type QuizRoundOptions,
} from '@hoopcraft/shared';
import { loadLocalProgress, upsertLocalProgress } from './localProgress';
import { isSupabaseConfigured, supabase } from './supabase';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000';

async function authHeader(): Promise<Record<string, string>> {
  if (!isSupabaseConfigured) return {};
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function usePlays(query = '', category?: string) {
  return useQuery({
    queryKey: ['plays', query, category],
    queryFn: async (): Promise<Play[]> => {
      try {
        const params = new URLSearchParams();
        if (query) params.set('q', query);
        if (category) params.set('category', category);
        const res = await fetch(`${API_URL}/plays?${params.toString()}`);
        if (res.ok) {
          const json = await res.json();
          return json.items as Play[];
        }
      } catch {
        // fall through to offline catalog
      }
      let items = query ? searchPlays(query) : PLAYS;
      if (category) items = items.filter((p) => p.category === category);
      return items;
    },
  });
}

export function usePlay(slug: string) {
  return useQuery({
    queryKey: ['play', slug],
    queryFn: async (): Promise<Play | undefined> => {
      try {
        const res = await fetch(`${API_URL}/plays/${slug}`);
        if (res.ok) {
          const json = await res.json();
          return json.play as Play;
        }
      } catch {
        // offline
      }
      return getPlayBySlug(slug);
    },
    enabled: Boolean(slug),
  });
}

export async function fetchQuizRound(options: QuizRoundOptions) {
  try {
    const params = new URLSearchParams();
    params.set('count', String(options.count ?? 8));
    if (options.categories?.length) params.set('categories', options.categories.join(','));
    if (options.difficulty && options.difficulty !== 'all') {
      params.set('difficulty', options.difficulty);
    }
    const res = await fetch(`${API_URL}/quiz/round?${params.toString()}`);
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json.questions)) return json.questions;
    }
  } catch {
    // offline
  }
  return buildQuizRound(options);
}

export function useSubmitQuiz() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { playId: string; answer: string; correctAnswer: string }) => {
      try {
        const res = await fetch(`${API_URL}/quiz/submit`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(await authHeader()),
          },
          body: JSON.stringify(payload),
        });
        if (res.ok) return res.json();
      } catch {
        // offline scoring
      }
      const correct = payload.answer.trim().toLowerCase() === payload.correctAnswer.trim().toLowerCase();
      return { correct, masteryDelta: correct ? 10 : 0, offline: true };
    },
    onSuccess: async (result, variables) => {
      const items = await loadLocalProgress();
      const existing = items.find((i) => i.playId === variables.playId);
      const quizAttempts = (existing?.quizAttempts ?? 0) + 1;
      const quizCorrect = (existing?.quizCorrect ?? 0) + (result.correct ? 1 : 0);
      const mastery = Math.min(100, Math.round((quizCorrect / quizAttempts) * 100));
      await upsertLocalProgress(variables.playId, {
        quizAttempts,
        quizCorrect,
        mastery,
        views: existing?.views ?? 0,
      });
      qc.invalidateQueries({ queryKey: ['progress'] });
    },
  });
}

export function useRecordView() {
  return useMutation({
    mutationFn: async (playId: string) => {
      const items = await loadLocalProgress();
      const existing = items.find((i) => i.playId === playId);
      await upsertLocalProgress(playId, {
        views: (existing?.views ?? 0) + 1,
        mastery: existing?.mastery ?? 0,
        quizAttempts: existing?.quizAttempts ?? 0,
        quizCorrect: existing?.quizCorrect ?? 0,
      });
      try {
        await fetch(`${API_URL}/progress/view`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(await authHeader()),
          },
          body: JSON.stringify({ playId }),
        });
      } catch {
        // ignore offline
      }
    },
  });
}

export function useMyProgress() {
  return useQuery({
    queryKey: ['progress'],
    queryFn: async () => {
      try {
        const res = await fetch(`${API_URL}/progress/me`, {
          headers: await authHeader(),
        });
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json.items) && json.items.length) {
            return json.items.map((i: Record<string, unknown>) => ({
              play_id: i.play_id ?? i.playId,
              mastery: i.mastery ?? 0,
              views: i.views ?? 0,
              quiz_correct: i.quiz_correct ?? i.quizCorrect ?? 0,
              quiz_attempts: i.quiz_attempts ?? i.quizAttempts ?? 0,
            }));
          }
        }
      } catch {
        // offline
      }
      const local = await loadLocalProgress();
      return local.map((i) => ({
        play_id: i.playId,
        mastery: i.mastery,
        views: i.views,
        quiz_correct: i.quizCorrect,
        quiz_attempts: i.quizAttempts,
      }));
    },
  });
}
