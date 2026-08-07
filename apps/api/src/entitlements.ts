import { getSupabaseAdmin, hasSupabase } from './supabase';

export type PlanTier = 'free' | 'pro';

export type EntitlementSnapshot = {
  plan: PlanTier;
  isPro: boolean;
  status: string | null;
  productId: string | null;
  expiresAt: string | null;
  willRenew: boolean;
  freePlayIds: string[];
  freeQuizMaxQuestions: number;
  freeQuizRoundsPerDay: number;
};

const ACTIVE = new Set(['active', 'grace', 'billing_retry']);

export function isEntitlementActive(row: {
  status?: string | null;
  expires_at?: string | null;
} | null): boolean {
  if (!row?.status || !ACTIVE.has(row.status)) return false;
  if (!row.expires_at) return true;
  return Date.parse(row.expires_at) > Date.now();
}

export async function loadFreePlayIds(): Promise<string[]> {
  if (!hasSupabase()) {
    const { FREE_PLAY_IDS } = await import('@hoopcraft/shared');
    return [...FREE_PLAY_IDS];
  }
  const sb = getSupabaseAdmin();
  const { data, error } = await sb.from('free_play_ids').select('play_id').order('sort_order');
  if (error || !data?.length) {
    const { FREE_PLAY_IDS } = await import('@hoopcraft/shared');
    return [...FREE_PLAY_IDS];
  }
  return data.map((r) => r.play_id as string);
}

export async function resolveEntitlement(userId: string | null): Promise<EntitlementSnapshot> {
  const { FREE_PLAY_IDS, FREE_QUIZ_MAX_QUESTIONS, FREE_QUIZ_ROUNDS_PER_DAY } = await import(
    '@hoopcraft/shared'
  );
  const freePlayIds = await loadFreePlayIds();
  const base: EntitlementSnapshot = {
    plan: 'free',
    isPro: false,
    status: null,
    productId: null,
    expiresAt: null,
    willRenew: false,
    freePlayIds: freePlayIds.length ? freePlayIds : [...FREE_PLAY_IDS],
    freeQuizMaxQuestions: FREE_QUIZ_MAX_QUESTIONS,
    freeQuizRoundsPerDay: FREE_QUIZ_ROUNDS_PER_DAY,
  };

  if (!userId || !hasSupabase()) return base;

  const sb = getSupabaseAdmin();
  const { data } = await sb.from('entitlements').select('*').eq('user_id', userId).maybeSingle();
  if (!isEntitlementActive(data)) return base;

  return {
    ...base,
    plan: 'pro',
    isPro: true,
    status: data!.status,
    productId: data!.product_id ?? null,
    expiresAt: data!.expires_at ?? null,
    willRenew: Boolean(data!.will_renew),
  };
}

/** UTC calendar day key for free quiz caps. */
export function utcDayKey(d = new Date()): string {
  return d.toISOString().slice(0, 10);
}

export async function getQuizRoundsToday(userId: string): Promise<number> {
  if (!hasSupabase()) return 0;
  const sb = getSupabaseAdmin();
  const day = utcDayKey();
  const { data } = await sb
    .from('quiz_daily_usage')
    .select('rounds')
    .eq('user_id', userId)
    .eq('day', day)
    .maybeSingle();
  return data?.rounds ?? 0;
}

export async function incrementQuizRoundsToday(userId: string): Promise<number> {
  if (!hasSupabase()) return 1;
  const sb = getSupabaseAdmin();
  const day = utcDayKey();
  const current = await getQuizRoundsToday(userId);
  const next = current + 1;
  await sb.from('quiz_daily_usage').upsert({
    user_id: userId,
    day,
    rounds: next,
  });
  return next;
}
