import * as Linking from 'expo-linking';
import * as QueryParams from 'expo-auth-session/build/QueryParams';
import { supabase } from './supabase';

/** Deep link used for email confirmation / password recovery redirects. */
export function getAuthRedirectTo() {
  return Linking.createURL('auth/callback');
}

const handledUrls = new Set<string>();

/**
 * Exchange tokens from an inbound auth deep link (confirm email, recovery, OAuth).
 * PKCE redirects include `code`; implicit-flow links include access/refresh tokens.
 * Returns true when a session was established.
 */
export async function createSessionFromUrl(url: string): Promise<boolean> {
  if (handledUrls.has(url)) return true;
  if (!url.includes('auth/callback') && !url.includes('code=') && !url.includes('access_token=')) {
    return false;
  }

  const { params, errorCode } = QueryParams.getQueryParams(url);
  const paramError = errorCode || params.error_description || params.error;
  if (paramError) throw new Error(String(paramError));

  const code = params.code;
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        handledUrls.add(url);
        return true;
      }
      throw error;
    }
    handledUrls.add(url);
    return true;
  }

  const access_token = params.access_token;
  const refresh_token = params.refresh_token;
  if (!access_token || !refresh_token) return false;

  const { error } = await supabase.auth.setSession({ access_token, refresh_token });
  if (error) throw error;
  handledUrls.add(url);
  return true;
}
