import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import * as Linking from 'expo-linking';
import { useQueryClient } from '@tanstack/react-query';
import { createSessionFromUrl, getAuthRedirectTo } from '../lib/authRedirect';
import { clearLocalProgress } from '../lib/localProgress';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000';

/** Public legal pages (privacy policy + web account-deletion instructions). */
export const LEGAL_BASE_URL = 'https://hoopcraft-legal.vercel.app';
export const PRIVACY_POLICY_URL = `${LEGAL_BASE_URL}/privacy`;
export const ACCOUNT_DELETION_URL = `${LEGAL_BASE_URL}/account-deletion`;

type AuthContextValue = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  configured: boolean;
  passwordRecoveryPending: boolean;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (email: string, password: string, displayName: string) => Promise<string | null>;
  resetPassword: (email: string) => Promise<string | null>;
  updatePassword: (password: string) => Promise<string | null>;
  signOut: () => Promise<void>;
  deleteAccount: () => Promise<string | null>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function validateCredentials(email: string, password: string): string | null {
  if (!email.includes('@') || email.length < 5) return 'Enter a valid email address.';
  if (password.length < 6) return 'Password must be at least 6 characters.';
  return null;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [passwordRecoveryPending, setPasswordRecoveryPending] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    let alive = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!alive) return;
      setSession(data.session);
      setLoading(false);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((event, next) => {
      if (event === 'PASSWORD_RECOVERY') setPasswordRecoveryPending(true);
      if (event === 'SIGNED_OUT') setPasswordRecoveryPending(false);
      setSession(next);
      queryClient.invalidateQueries({ queryKey: ['progress'] });
      queryClient.invalidateQueries({ queryKey: ['entitlement'] });
      queryClient.invalidateQueries({ queryKey: ['plays'] });
    });

    async function handleUrl(url: string | null) {
      if (!url) return;
      try {
        await createSessionFromUrl(url);
      } catch (err) {
        console.warn('Auth deep link failed', err);
      }
    }

    Linking.getInitialURL().then(handleUrl);
    const linkSub = Linking.addEventListener('url', ({ url }) => {
      void handleUrl(url);
    });

    return () => {
      alive = false;
      sub.subscription.unsubscribe();
      linkSub.remove();
    };
  }, [queryClient]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      session,
      loading,
      configured: isSupabaseConfigured,
      passwordRecoveryPending,
      async signIn(email, password) {
        const invalid = validateCredentials(email, password);
        if (invalid) return invalid;
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        return error?.message ?? null;
      },
      async signUp(email, password, displayName) {
        const invalid = validateCredentials(email, password);
        if (invalid) return invalid;
        if (!displayName.trim()) return 'Enter a display name.';

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: displayName.trim() },
            emailRedirectTo: getAuthRedirectTo(),
          },
        });
        if (error) {
          const msg = error.message.toLowerCase();
          if (msg.includes('rate limit') || msg.includes('email rate')) {
            return 'Too many signup emails sent. Wait a few minutes, or disable Confirm email in Supabase Auth settings.';
          }
          return error.message;
        }

        // When email confirmation is required, session is null until the user clicks the link.
        if (!data.session) {
          return 'CHECK_EMAIL';
        }
        return null;
      },
      async resetPassword(email) {
        if (!email.includes('@') || email.length < 5) return 'Enter a valid email address.';
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: getAuthRedirectTo(),
        });
        return error?.message ?? null;
      },
      async updatePassword(password) {
        if (password.length < 6) return 'Password must be at least 6 characters.';
        const { error } = await supabase.auth.updateUser({ password });
        if (error) return error.message;
        setPasswordRecoveryPending(false);
        return null;
      },
      async signOut() {
        await supabase.auth.signOut();
        queryClient.invalidateQueries({ queryKey: ['progress'] });
      },
      async deleteAccount() {
        const token = session?.access_token;
        if (!token) return 'You must be signed in to delete your account.';

        try {
          const res = await fetch(`${API_URL}/account`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` },
          });
          if (!res.ok) {
            const body = (await res.json().catch(() => null)) as { error?: string } | null;
            return body?.error ?? `Could not delete account (${res.status}).`;
          }
        } catch {
          return 'Could not reach the server to delete your account.';
        }

        await clearLocalProgress();
        await supabase.auth.signOut();
        queryClient.invalidateQueries({ queryKey: ['progress'] });
        return null;
      },
    }),
    [session, loading, queryClient, passwordRecoveryPending],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
