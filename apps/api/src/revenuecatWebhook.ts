import { getSupabaseAdmin, hasSupabase } from './supabase';

type RevenueCatEvent = {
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

type RevenueCatWebhookBody = {
  api_version?: string;
  event?: RevenueCatEvent;
};

const ACTIVE_TYPES = new Set([
  'INITIAL_PURCHASE',
  'RENEWAL',
  'UNCANCELLATION',
  'PRODUCT_CHANGE',
  'NON_RENEWING_PURCHASE',
  'SUBSCRIPTION_EXTENDED',
  'TEMPORARY_ENTITLEMENT_GRANT',
  'TRANSFER',
]);

const GRACE_TYPES = new Set(['BILLING_ISSUE']);
const EXPIRED_TYPES = new Set(['EXPIRATION']);
const REFUNDED_TYPES = new Set(['REFUND']);

function mapStore(store?: string | null): 'app_store' | 'play_store' | 'stripe' | 'promo' | null {
  switch ((store ?? '').toUpperCase()) {
    case 'APP_STORE':
    case 'MAC_APP_STORE':
      return 'app_store';
    case 'PLAY_STORE':
      return 'play_store';
    case 'STRIPE':
      return 'stripe';
    case 'PROMOTIONAL':
    case 'TEST_STORE':
    case 'RC_BILLING':
      return 'promo';
    default:
      return null;
  }
}

function resolveStatus(type: string): 'active' | 'grace' | 'billing_retry' | 'expired' | 'refunded' | 'inactive' {
  if (ACTIVE_TYPES.has(type) || type === 'CANCELLATION') return 'active';
  if (GRACE_TYPES.has(type)) return 'billing_retry';
  if (REFUNDED_TYPES.has(type)) return 'refunded';
  if (EXPIRED_TYPES.has(type)) return 'expired';
  return 'inactive';
}

function hasProEntitlement(event: RevenueCatEvent): boolean {
  const ids = event.entitlement_ids ?? [];
  if (
    ids.some((id) => {
      const lower = id.toLowerCase();
      return lower === 'pro' || lower === 'hoopcraft pro' || lower.includes('pro');
    })
  ) {
    return true;
  }
  const product = (event.product_id ?? '').toLowerCase();
  return (
    product.includes('hoopcraft_pro') ||
    product.includes('yearly') ||
    product.includes('monthly') ||
    product.includes('pro')
  );
}

function resolveCandidateUserId(event: RevenueCatEvent): string | null {
  const candidates = [event.app_user_id, event.original_app_user_id].filter(Boolean) as string[];
  for (const id of candidates) {
    // Prefer UUID-shaped Supabase user ids (ignore anonymous RC ids).
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
      return id;
    }
  }
  return null;
}

/** Only return a user id that exists in auth (via profiles), so FK inserts never 500. */
async function resolveKnownUserId(event: RevenueCatEvent): Promise<string | null> {
  const candidate = resolveCandidateUserId(event);
  if (!candidate) return null;
  const sb = getSupabaseAdmin();
  const { data } = await sb.from('profiles').select('id').eq('id', candidate).maybeSingle();
  return data?.id ?? null;
}

export async function handleRevenueCatWebhook(
  body: RevenueCatWebhookBody,
): Promise<{ ok: boolean; skipped?: string; userId?: string; status?: string }> {
  if (!hasSupabase()) return { ok: false, skipped: 'supabase_unavailable' };

  const event = body.event;
  if (!event?.type || !event.id) return { ok: false, skipped: 'invalid_event' };

  const sb = getSupabaseAdmin();
  const userId = await resolveKnownUserId(event);

  // Idempotency via entitlement_events unique (provider, event_id).
  // user_id may be null for RC test events / anonymous ids (FK to auth.users).
  const { error: insertEventError } = await sb.from('entitlement_events').insert({
    user_id: userId,
    provider: 'revenuecat',
    event_id: event.id,
    event_type: event.type,
    payload: body as unknown as Record<string, unknown>,
  });

  if (insertEventError) {
    // Duplicate event id → already processed
    if (insertEventError.code === '23505') {
      return { ok: true, skipped: 'duplicate' };
    }
    throw new Error(insertEventError.message);
  }

  if (!userId) return { ok: true, skipped: 'no_supabase_user' };
  if (!hasProEntitlement(event) && event.type !== 'EXPIRATION' && event.type !== 'REFUND') {
    return { ok: true, skipped: 'not_pro_entitlement', userId };
  }

  const status = resolveStatus(event.type);
  const expiresAt =
    typeof event.expiration_at_ms === 'number'
      ? new Date(event.expiration_at_ms).toISOString()
      : null;
  const willRenew = status === 'active' && event.type !== 'CANCELLATION' && event.type !== 'EXPIRATION';

  const { error } = await sb.from('entitlements').upsert({
    user_id: userId,
    entitlement: 'pro',
    status,
    store: mapStore(event.store),
    product_id: event.product_id ?? null,
    store_transaction_id: event.transaction_id ?? null,
    original_transaction_id: event.original_transaction_id ?? null,
    revenuecat_app_user_id: event.app_user_id ?? null,
    expires_at: expiresAt,
    will_renew: willRenew,
    raw: {
      type: event.type,
      environment: event.environment ?? null,
      event_id: event.id,
    },
    updated_at: new Date().toISOString(),
  });

  if (error) throw new Error(error.message);
  return { ok: true, userId, status };
}

export function verifyRevenueCatAuth(header?: string): boolean {
  const secret = process.env.REVENUECAT_WEBHOOK_SECRET?.trim();
  if (!secret) return false;
  if (!header) return false;
  if (header === secret) return true;
  if (header === `Bearer ${secret}`) return true;
  return false;
}
