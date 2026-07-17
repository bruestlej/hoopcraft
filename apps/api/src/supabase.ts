import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let admin: SupabaseClient | null = null;

export function hasSupabase(): boolean {
  const url = process.env.SUPABASE_URL ?? '';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';
  if (!url || !key) return false;
  if (url.includes('YOUR_PROJECT')) return false;
  if (key.includes('your_service_role') || key.includes('your_anon')) return false;
  return true;
}

export function getSupabaseAdmin(): SupabaseClient {
  if (!hasSupabase()) {
    throw new Error('Supabase is not configured');
  }
  if (!admin) {
    admin = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return admin;
}
