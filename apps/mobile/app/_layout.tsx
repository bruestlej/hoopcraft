import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts, BebasNeue_400Regular } from '@expo-google-fonts/bebas-neue';
import { DMSans_400Regular, DMSans_500Medium, DMSans_700Bold } from '@expo-google-fonts/dm-sans';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView as GestureHandlerRootViewRaw } from 'react-native-gesture-handler';
import { asComponent } from '../src/lib/asComponent';
import { AuthProvider } from '../src/providers/AuthProvider';
import { DiagramSettingsProvider } from '../src/providers/DiagramSettingsProvider';
import { PurchasesProvider } from '../src/providers/PurchasesProvider';
import { QueryProvider } from '../src/providers/QueryProvider';
import { colors } from '../src/theme';

const GestureHandlerRootView = asComponent<{ style?: object }>(GestureHandlerRootViewRaw);

SplashScreen.preventAutoHideAsync().catch(() => undefined);

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    BebasNeue_400Regular,
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync().catch(() => undefined);
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.hardwoodSoft} />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryProvider>
        <AuthProvider>
          <PurchasesProvider>
            <DiagramSettingsProvider>
            <StatusBar style="light" />
            <Stack
              screenOptions={{
                headerStyle: { backgroundColor: colors.bg },
                headerTintColor: colors.chalk,
                headerTitleStyle: { fontFamily: 'DMSans_700Bold' },
                contentStyle: { backgroundColor: colors.bg },
              }}
            >
              <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Home' }} />
              <Stack.Screen name="play/[slug]" options={{ title: 'Learn', headerBackTitle: 'Home' }} />
              <Stack.Screen name="settings" options={{ title: 'Settings', headerBackTitle: 'Home' }} />
              <Stack.Screen name="auth" options={{ headerShown: false, presentation: 'modal' }} />
              <Stack.Screen name="paywall" options={{ title: 'HoopCraft Pro', presentation: 'modal' }} />
            </Stack>
            </DiagramSettingsProvider>
          </PurchasesProvider>
        </AuthProvider>
      </QueryProvider>
    </GestureHandlerRootView>
  );
}
