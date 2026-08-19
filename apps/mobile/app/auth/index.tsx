import React, { useState } from 'react';
import { Alert, Linking, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import {
  ACCOUNT_DELETION_URL,
  PRIVACY_POLICY_URL,
  useAuth,
} from '../../src/providers/AuthProvider';
import { colors, spacing } from '../../src/theme';

type Mode = 'in' | 'up' | 'reset';

export default function AuthScreen() {
  const {
    configured,
    user,
    signIn,
    signUp,
    signOut,
    resetPassword,
    deleteAccount,
    passwordRecoveryPending,
    updatePassword,
  } = useAuth();
  const [mode, setMode] = useState<Mode>('in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit() {
    setBusy(true);
    setError(null);
    setInfo(null);

    if (mode === 'reset') {
      const err = await resetPassword(email.trim());
      setBusy(false);
      if (err) setError(err);
      else {
        setInfo('Check your email for a password reset link.');
        setMode('in');
      }
      return;
    }

    const err =
      mode === 'in'
        ? await signIn(email.trim(), password)
        : await signUp(email.trim(), password, name.trim() || 'Player');
    setBusy(false);

    if (err === 'CHECK_EMAIL') {
      setInfo('Account created. Check your email to confirm, then sign in.');
      setMode('in');
      return;
    }
    if (err) setError(err);
    else router.back();
  }

  async function onUpdatePassword() {
    setBusy(true);
    setError(null);
    setInfo(null);
    if (password !== confirmPassword) {
      setBusy(false);
      setError('Passwords do not match.');
      return;
    }
    const err = await updatePassword(password);
    setBusy(false);
    if (err) setError(err);
    else {
      setPassword('');
      setConfirmPassword('');
      setInfo('Password updated. You are signed in.');
    }
  }

  function confirmDeleteAccount() {
    Alert.alert(
      'Delete account?',
      'This permanently deletes your HoopCraft account, synced progress, and quiz history. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setBusy(true);
            setError(null);
            const err = await deleteAccount();
            setBusy(false);
            if (err) setError(err);
            else {
              Alert.alert('Account deleted', 'Your account and cloud data have been removed.');
              router.back();
            }
          },
        },
      ],
    );
  }

  if (!configured) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>Accounts unavailable</Text>
        <Text style={styles.body}>You can keep studying on this device without an account.</Text>
        {__DEV__ ? (
          <Text style={styles.devHint}>
            Dev: set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.
          </Text>
        ) : null}
        <Pressable style={styles.primary} onPress={() => router.back()}>
          <Text style={styles.primaryText}>Back</Text>
        </Pressable>
      </View>
    );
  }

  if (passwordRecoveryPending) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>Choose a new password</Text>
        <Text style={styles.body}>Enter a new password for {user?.email ?? 'your account'}.</Text>
        <TextInput
          style={styles.input}
          placeholder="New password"
          placeholderTextColor={colors.chalkMuted}
          secureTextEntry
          autoComplete="new-password"
          textContentType="newPassword"
          value={password}
          onChangeText={setPassword}
        />
        <TextInput
          style={styles.input}
          placeholder="Confirm password"
          placeholderTextColor={colors.chalkMuted}
          secureTextEntry
          autoComplete="new-password"
          textContentType="newPassword"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {info ? <Text style={styles.info}>{info}</Text> : null}
        <Pressable style={styles.primary} onPress={onUpdatePassword} disabled={busy}>
          <Text style={styles.primaryText}>{busy ? 'Working…' : 'Update password'}</Text>
        </Pressable>
      </View>
    );
  }

  if (user) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>You&apos;re signed in</Text>
        <Text style={styles.body}>{user.email}</Text>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {info ? <Text style={styles.info}>{info}</Text> : null}
        <Pressable
          style={styles.primary}
          disabled={busy}
          onPress={async () => {
            await signOut();
            router.back();
          }}
        >
          <Text style={styles.primaryText}>Sign out</Text>
        </Pressable>
        <Pressable style={styles.danger} disabled={busy} onPress={confirmDeleteAccount}>
          <Text style={styles.dangerText}>{busy ? 'Deleting…' : 'Delete account'}</Text>
        </Pressable>
        <Pressable onPress={() => Linking.openURL(PRIVACY_POLICY_URL)}>
          <Text style={styles.switch}>Privacy policy</Text>
        </Pressable>
      </View>
    );
  }

  const title =
    mode === 'in' ? 'Welcome back' : mode === 'up' ? 'Create account' : 'Reset password';
  const subtitle =
    mode === 'in'
      ? 'Sign in to sync mastery across devices.'
      : mode === 'up'
        ? 'Create an account to sync mastery across devices.'
        : 'We’ll email you a link to choose a new password.';

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{subtitle}</Text>

      {mode === 'up' ? (
        <TextInput
          style={styles.input}
          placeholder="Display name"
          placeholderTextColor={colors.chalkMuted}
          autoComplete="name"
          value={name}
          onChangeText={setName}
        />
      ) : null}
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor={colors.chalkMuted}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        textContentType="emailAddress"
        value={email}
        onChangeText={setEmail}
      />
      {mode !== 'reset' ? (
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor={colors.chalkMuted}
          secureTextEntry
          autoComplete={mode === 'up' ? 'new-password' : 'password'}
          textContentType={mode === 'up' ? 'newPassword' : 'password'}
          value={password}
          onChangeText={setPassword}
        />
      ) : null}

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {info ? <Text style={styles.info}>{info}</Text> : null}

      <Pressable style={styles.primary} onPress={onSubmit} disabled={busy}>
        <Text style={styles.primaryText}>
          {busy
            ? 'Working…'
            : mode === 'in'
              ? 'Sign in'
              : mode === 'up'
                ? 'Sign up'
                : 'Send reset link'}
        </Text>
      </Pressable>

      {mode === 'in' ? (
        <Pressable onPress={() => setMode('reset')}>
          <Text style={styles.switch}>Forgot password?</Text>
        </Pressable>
      ) : null}

      <Pressable
        onPress={() => {
          setError(null);
          setInfo(null);
          setMode((m) => (m === 'in' ? 'up' : 'in'));
        }}
      >
        <Text style={styles.switch}>
          {mode === 'in'
            ? 'Need an account? Sign up'
            : mode === 'up'
              ? 'Have an account? Sign in'
              : 'Back to sign in'}
        </Text>
      </Pressable>

      <Pressable onPress={() => Linking.openURL(PRIVACY_POLICY_URL)}>
        <Text style={styles.legal}>Privacy policy</Text>
      </Pressable>
      <Pressable onPress={() => Linking.openURL(ACCOUNT_DELETION_URL)}>
        <Text style={styles.legal}>Account deletion help</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, padding: spacing.lg, gap: 12 },
  title: { fontFamily: 'BebasNeue_400Regular', fontSize: 40, color: colors.chalk },
  body: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, marginBottom: 8 },
  devHint: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalkMuted,
    fontSize: 13,
    lineHeight: 18,
  },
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
  danger: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.danger,
  },
  dangerText: { fontFamily: 'DMSans_700Bold', color: colors.danger },
  switch: {
    fontFamily: 'DMSans_500Medium',
    color: colors.hardwoodSoft,
    textAlign: 'center',
    marginTop: 8,
  },
  legal: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalkMuted,
    textAlign: 'center',
    fontSize: 13,
    textDecorationLine: 'underline',
  },
  error: { fontFamily: 'DMSans_500Medium', color: colors.danger },
  info: { fontFamily: 'DMSans_500Medium', color: colors.hardwoodSoft },
});
