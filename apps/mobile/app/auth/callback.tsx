import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as Linking from 'expo-linking';
import { createSessionFromUrl } from '../../src/lib/authRedirect';
import { useAuth } from '../../src/providers/AuthProvider';
import { colors, spacing } from '../../src/theme';

export default function AuthCallbackScreen() {
  const { session } = useAuth();
  const params = useLocalSearchParams<{ code?: string | string[] }>();
  const linkingUrl = Linking.useLinkingURL();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (session) router.replace('/auth');
  }, [session]);

  useEffect(() => {
    let cancelled = false;

    async function completeAuth() {
      try {
        const code = Array.isArray(params.code) ? params.code[0] : params.code;
        const url =
          linkingUrl ??
          (await Linking.getInitialURL()) ??
          (code ? `hoopcraft://auth/callback?code=${encodeURIComponent(code)}` : null);

        if (!url) return;
        await createSessionFromUrl(url);
        if (!cancelled) router.replace('/auth');
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Could not complete sign-in from this link.');
        }
      }
    }

    void completeAuth();
    return () => {
      cancelled = true;
    };
  }, [linkingUrl, params.code]);

  if (error) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>Couldn&apos;t finish sign-in</Text>
        <Text style={styles.body}>{error}</Text>
        <Pressable style={styles.primary} onPress={() => router.replace('/auth')}>
          <Text style={styles.primaryText}>Back to account</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ActivityIndicator color={colors.hardwoodSoft} />
      <Text style={styles.body}>Signing you in…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: spacing.lg,
    gap: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: 'BebasNeue_400Regular', fontSize: 40, color: colors.chalk, textAlign: 'center' },
  body: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, textAlign: 'center' },
  primary: {
    backgroundColor: colors.hardwood,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryText: { fontFamily: 'DMSans_700Bold', color: colors.chalk },
});
