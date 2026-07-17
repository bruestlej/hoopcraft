import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../src/providers/AuthProvider';
import { colors, spacing } from '../src/theme';

export default function AuthScreen() {
  const { configured, user, signIn, signUp, signOut } = useAuth();
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit() {
    setBusy(true);
    setError(null);
    const err =
      mode === 'in'
        ? await signIn(email.trim(), password)
        : await signUp(email.trim(), password, name.trim() || 'Player');
    setBusy(false);
    if (err) setError(err);
    else router.back();
  }

  if (!configured) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>Supabase not configured</Text>
        <Text style={styles.body}>
          Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to enable hosted auth.
          The app works offline without an account.
        </Text>
        <Pressable style={styles.primary} onPress={() => router.back()}>
          <Text style={styles.primaryText}>Back</Text>
        </Pressable>
      </View>
    );
  }

  if (user) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>You&apos;re signed in</Text>
        <Text style={styles.body}>{user.email}</Text>
        <Pressable
          style={styles.primary}
          onPress={async () => {
            await signOut();
            router.back();
          }}
        >
          <Text style={styles.primaryText}>Sign out</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{mode === 'in' ? 'Welcome back' : 'Create account'}</Text>
      <Text style={styles.body}>Hosted auth via Supabase — progress syncs to your profile.</Text>

      {mode === 'up' ? (
        <TextInput
          style={styles.input}
          placeholder="Display name"
          placeholderTextColor={colors.chalkMuted}
          value={name}
          onChangeText={setName}
        />
      ) : null}
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor={colors.chalkMuted}
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor={colors.chalkMuted}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable style={styles.primary} onPress={onSubmit} disabled={busy}>
        <Text style={styles.primaryText}>{busy ? 'Working…' : mode === 'in' ? 'Sign in' : 'Sign up'}</Text>
      </Pressable>

      <Pressable onPress={() => setMode((m) => (m === 'in' ? 'up' : 'in'))}>
        <Text style={styles.switch}>
          {mode === 'in' ? 'Need an account? Sign up' : 'Have an account? Sign in'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, padding: spacing.lg, gap: 12 },
  title: { fontFamily: 'BebasNeue_400Regular', fontSize: 40, color: colors.chalk },
  body: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, marginBottom: 8 },
  input: {
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: colors.chalk,
    fontFamily: 'DMSans_400Regular',
  },
  primary: {
    backgroundColor: colors.hardwood,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryText: { fontFamily: 'DMSans_700Bold', color: colors.chalk },
  switch: {
    fontFamily: 'DMSans_500Medium',
    color: colors.hardwoodSoft,
    textAlign: 'center',
    marginTop: 8,
  },
  error: { fontFamily: 'DMSans_500Medium', color: colors.danger },
});
