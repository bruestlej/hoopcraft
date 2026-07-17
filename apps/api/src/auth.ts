import { getSupabaseAdmin, hasSupabase } from './supabase';

export async function verifyUser(authHeader?: string): Promise<{ id: string; email?: string } | null> {
  if (!authHeader?.startsWith('Bearer ')) return null;
  if (!hasSupabase()) return null;

  const token = authHeader.slice('Bearer '.length);
  const sb = getSupabaseAdmin();
  const { data, error } = await sb.auth.getUser(token);
  if (error || !data.user) return null;
  return { id: data.user.id, email: data.user.email };
}
