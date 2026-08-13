import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  FREE_PLAY_IDS,
  FREE_QUIZ_MAX_QUESTIONS,
  PLAYS,
  buildQuizRound,
  getPlayBySlug,
  isFreePlayId,
  presentPlay,
  searchPlays,
  type Play,
  type QuizRoundOptions,
} from '@hoopcraft/shared';
import {
  loadLocalProgress,
  localToRow,
  mergeProgressRows,
  progressNeedsSync,
  rowToLocal,
  saveLocalProgress,
  upsertLocalProgress,
  type ProgressRow,
} from './localProgress';
import { isSupabaseConfigured, supabase } from './supabase';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000';

export type CatalogPlay = Play & { locked?: boolean };

/** Store Pro is device-based; API still returns locked teasers for signed-out users. */
export function unlockCatalogPlay(play: CatalogPlay, isPro: boolean): CatalogPlay {
  if (!isPro || !play.locked) return play;
  const full = getPlayBySlug(play.slug) ?? PLAYS.find((p) => p.id === play.id);
  return full ? presentPlay(full, true) : { ...play, locked: false };
}

export type Entitlement = {
  plan: 'free' | 'pro';
  isPro: boolean;
  status: string | null;
  productId: string | null;
  expiresAt: string | null;
  willRenew: boolean;
  freePlayIds: string[];
  freeQuizMaxQuestions: number;
  freeQuizRoundsPerDay: number;
};

const DEFAULT_ENTITLEMENT: Entitlement = {
  plan: 'free',
  isPro: false,
  status: null,
  productId: null,
  expiresAt: null,
  willRenew: false,
  freePlayIds: [...FREE_PLAY_IDS],
  freeQuizMaxQuestions: FREE_QUIZ_MAX_QUESTIONS,
  freeQuizRoundsPerDay: 1,
};

async function getAccessToken(): Promise<string | null> {
  if (!isSupabaseConfigured) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ?? null;
}

async function authHeader(): Promise<Record<string, string>> {
  const token = await getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function useEntitlement() {
  return useQuery({
    queryKey: ['entitlement'],
    queryFn: async (): Promise<Entitlement> => {
      try {
        const res = await fetch(`${API_URL}/me/entitlement`, {
          headers: await authHeader(),
        });
        if (res.ok) {
          const json = (await res.json()) as Entitlement;
          return {
            ...DEFAULT_ENTITLEMENT,
            ...json,
            freePlayIds: json.freePlayIds?.length ? json.freePlayIds : [...FREE_PLAY_IDS],
          };
        }
      } catch {
        // offline free
      }
      return DEFAULT_ENTITLEMENT;
    },
  });
}

export function usePlays(query = '', category?: string) {
  return useQuery({
    queryKey: ['plays', query, category],
    queryFn: async (): Promise<CatalogPlay[]> => {
      try {
        const params = new URLSearchParams();
        if (query) params.set('q', query);
        if (category) params.set('category', category);
        const res = await fetch(`${API_URL}/plays?${params.toString()}`, {
          headers: await authHeader(),
        });
        if (res.ok) {
          const json = await res.json();
          return json.items as CatalogPlay[];
        }
      } catch {
        // fall through to offline catalog
      }
      let items = query ? searchPlays(query) : PLAYS;
      if (category) items = items.filter((p) => p.category === category);
      return items.map((p) => presentPlay(p, false));
    },
  });
}

export function usePlay(slug: string) {
  return useQuery({
    queryKey: ['play', slug],
    queryFn: async (): Promise<CatalogPlay | undefined> => {
      try {
        const res = await fetch(`${API_URL}/plays/${slug}`, {
          headers: await authHeader(),
        });
        if (res.ok) {
          const json = await res.json();
          return json.play as CatalogPlay;
        }
      } catch {
        // offline
      }
      const play = getPlayBySlug(slug);
      return play ? presentPlay(play, false) : undefined;
    },
    enabled: Boolean(slug),
  });
}

export type QuizRoundResult =
  | { ok: true; questions: Awaited<ReturnType<typeof buildQuizRound>> }
  | { ok: false; code: 'FREE_QUIZ_LIMIT'; message: string };

export async function fetchQuizRound(
  options: QuizRoundOptions,
  access?: { isPro?: boolean },
): Promise<QuizRoundResult> {
  const isPro = Boolean(access?.isPro);
  try {
    const params = new URLSearchParams();
    params.set('count', String(options.count ?? 8));
    if (options.categories?.length) params.set('categories', options.categories.join(','));
    if (options.difficulty && options.difficulty !== 'all') {
      params.set('difficulty', options.difficulty);
    }
    const res = await fetch(`${API_URL}/quiz/round?${params.toString()}`, {
      headers: await authHeader(),
    });
    if (res.status === 402) {
      if (isPro) {
        return { ok: true, questions: buildQuizRound(options) };
      }
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      return {
        ok: false,
        code: 'FREE_QUIZ_LIMIT',
        message: body?.error ?? 'Free daily Call It limit reached. Upgrade to Pro for unlimited rounds.',
      };
    }
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json.questions)) return { ok: true, questions: json.questions };
    }
  } catch {
    // offline
  }
  if (isPro) {
    return { ok: true, questions: buildQuizRound(options) };
  }
  const offline = buildQuizRound({
    ...options,
    count: Math.min(options.count ?? 8, FREE_QUIZ_MAX_QUESTIONS),
    difficulty: 'intro',
    playIds: [...FREE_PLAY_IDS],
  });
  return { ok: true, questions: offline };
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
      const token = await getAccessToken();
      if (!token) return;
      try {
        await fetch(`${API_URL}/progress/view`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ playId }),
        });
        // 402 = free plan; local progress still saved
      } catch {
        // ignore offline
      }
    },
  });
}

function normalizeRemoteItems(items: Record<string, unknown>[]): ProgressRow[] {
  return items.map((i) => ({
    play_id: String(i.play_id ?? i.playId ?? ''),
    mastery: Number(i.mastery ?? 0),
    views: Number(i.views ?? 0),
    quiz_correct: Number(i.quiz_correct ?? i.quizCorrect ?? 0),
    quiz_attempts: Number(i.quiz_attempts ?? i.quizAttempts ?? 0),
    last_studied_at: (i.last_studied_at as string | null | undefined) ?? null,
  }));
}

export function useMyProgress() {
  return useQuery({
    queryKey: ['progress'],
    queryFn: async (): Promise<ProgressRow[]> => {
      const localRows = (await loadLocalProgress()).map(localToRow);
      const token = await getAccessToken();

      if (!token) return localRows;

      let remoteRows: ProgressRow[] = [];
      let cloudSync = false;
      try {
        const res = await fetch(`${API_URL}/progress/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const json = await res.json();
          cloudSync = Boolean(json.cloudSync ?? json.isPro);
          if (Array.isArray(json.items)) {
            remoteRows = normalizeRemoteItems(json.items as Record<string, unknown>[]);
          }
        }
      } catch {
        return localRows;
      }

      // Free accounts: keep local progress only (no cloud merge/overwrite).
      if (!cloudSync) return localRows;

      const merged = mergeProgressRows(localRows, remoteRows);
      await saveLocalProgress(merged.map(rowToLocal));

      if (progressNeedsSync(localRows, remoteRows)) {
        try {
          await fetch(`${API_URL}/progress/sync`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              items: merged.map((i) => ({
                playId: i.play_id,
                views: i.views,
                quizAttempts: i.quiz_attempts,
                quizCorrect: i.quiz_correct,
                mastery: i.mastery,
                lastStudiedAt: i.last_studied_at,
              })),
            }),
          });
        } catch {
          // retry next fetch
        }
      }

      return merged;
    },
  });
}

export { isFreePlayId };
