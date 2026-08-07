import * as Linking from 'expo-linking';
import * as QueryParams from 'expo-auth-session/build/QueryParams';
import { supabase } from './supabase';

/** Deep link used for email confirmation / password recovery redirects. */
export function getAuthRedirectTo() {
  return Linking.createURL('auth/callback');
}

/**
 * Exchange tokens from an inbound auth deep link (confirm email, recovery, OAuth).
 * Returns true when a session was established.
 */
export async function createSessionFromUrl(url: string): Promise<boolean> {
  const { params, errorCode } = QueryParams.getQueryParams(url);
  if (errorCode) throw new Error(errorCode);

  const access_token = params.access_token;
  const refresh_token = params.refresh_token;
  if (!access_token || !refresh_token) return false;

  const { error } = await supabase.auth.setSession({ access_token, refresh_token });
  if (error) throw error;
  return true;
}
