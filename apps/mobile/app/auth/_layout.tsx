import React from 'react';
import { Stack } from 'expo-router';
import { colors } from '../../src/theme';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.bg },
        headerTintColor: colors.chalk,
        headerTitleStyle: { fontFamily: 'DMSans_700Bold' },
        contentStyle: { backgroundColor: colors.bg },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Account' }} />
      <Stack.Screen name="callback" options={{ headerShown: false, title: 'Signing in' }} />
    </Stack>
  );
}
