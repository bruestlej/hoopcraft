import { getSupabaseAdmin, hasSupabase } from './supabase';

function readJwtAudience(token: string): string | string[] | null {
  try {
    const part = token.split('.')[1];
    if (!part) return null;
    const json = Buffer.from(part, 'base64url').toString('utf8');
    const payload = JSON.parse(json) as { aud?: string | string[] };
    return payload.aud ?? null;
  } catch {
    return null;
  }
}

function audienceMatches(aud: string | string[] | null, expected: string): boolean {
  if (!aud) return false;
  if (typeof aud === 'string') return aud === expected;
  return aud.includes(expected);
}

export async function verifyUser(authHeader?: string): Promise<{ id: string; email?: string } | null> {
  if (!authHeader?.startsWith('Bearer ')) return null;
  if (!hasSupabase()) return null;

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token || token.length > 4096) return null;

  const expectedAud = (process.env.JWT_AUDIENCE ?? 'authenticated').trim();
  if (expectedAud && !audienceMatches(readJwtAudience(token), expectedAud)) {
    return null;
  }

  const sb = getSupabaseAdmin();
  const { data, error } = await sb.auth.getUser(token);
  if (error || !data.user) return null;
  return { id: data.user.id, email: data.user.email };
}
