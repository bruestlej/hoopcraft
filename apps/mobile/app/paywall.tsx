import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { PAYWALL_RESULT } from 'react-native-purchases-ui';
import { useEntitlement } from '../src/lib/api';
import { alertPurchaseError, usePurchases } from '../src/providers/PurchasesProvider';
import { useAuth } from '../src/providers/AuthProvider';
import { colors, spacing } from '../src/theme';

/**
 * Prefers the native RevenueCat Paywall (designed in the RC dashboard).
 * Falls back to a simple in-app card if the native UI is unavailable.
 */
export default function PaywallScreen() {
  const { user } = useAuth();
  const { data: entitlement, isFetching } = useEntitlement();
  const {
    ready,
    configured,
    unavailableReason,
    isProFromStore,
    monthlyPackage,
    yearlyPackage,
    purchasePackage,
    restore,
    presentPaywall,
    presentCustomerCenter,
    refreshOfferings,
  } = usePurchases();
  const [busy, setBusy] = useState<string | null>(null);
  const [openedNative, setOpenedNative] = useState(false);

  const alreadyPro = Boolean(entitlement?.isPro || isProFromStore);
  const canPurchase = configured && Boolean(user);

  useEffect(() => {
    if (!ready || isFetching || alreadyPro || !configured || !user || openedNative) return;

    let cancelled = false;
    (async () => {
      setOpenedNative(true);
      const result = await presentPaywall();
      if (cancelled) return;
      if (
        result === PAYWALL_RESULT.PURCHASED ||
        result === PAYWALL_RESULT.RESTORED ||
        result === PAYWALL_RESULT.NOT_PRESENTED
      ) {
        router.back();
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [ready, isFetching, alreadyPro, configured, user, openedNative, presentPaywall]);

  async function onBuy(kind: 'yearly' | 'monthly') {
    if (!user) {
      router.push('/auth');
      return;
    }
    if (!configured) {
      alertPurchaseError(unavailableReason);
      return;
    }
    const pkg = kind === 'yearly' ? yearlyPackage : monthlyPackage;
    if (!pkg) {
      alertPurchaseError(
        'That plan is not in your current offering yet. In RevenueCat, add yearly + monthly packages to the default offering.',
      );
      return;
    }
    setBusy(kind);
    const err = await purchasePackage(pkg);
    setBusy(null);
    if (err) alertPurchaseError(err);
    else {
      await refreshOfferings();
      router.back();
    }
  }

  async function onRestore() {
    setBusy('restore');
    const err = await restore();
    setBusy(null);
    if (err) alertPurchaseError(err);
    else router.back();
  }

  async function onManage() {
    setBusy('manage');
    const err = await presentCustomerCenter();
    setBusy(null);
    if (err) alertPurchaseError(err);
  }

  async function onShowNativePaywall() {
    if (!user) {
      router.push('/auth');
      return;
    }
    setBusy('native');
    const result = await presentPaywall();
    setBusy(null);
    if (result === PAYWALL_RESULT.PURCHASED || result === PAYWALL_RESULT.RESTORED) {
      router.back();
    }
  }

  if (!ready || isFetching) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.hardwoodSoft} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.kicker}>HOOPCRAFT PRO</Text>
      <Text style={styles.title}>Unlock the full floor</Text>
      <Text style={styles.sub}>
        Free keeps 25 intro actions and one Call It round a day. Pro unlocks all 108 plays, unlimited
        Call It, and cloud mastery sync.
      </Text>

      {alreadyPro ? (
        <View style={styles.activeCard}>
          <Text style={styles.activeTitle}>HoopCraft Pro is active</Text>
          <Text style={styles.activeBody}>Full catalog + cloud sync are unlocked.</Text>
          <Pressable style={styles.primary} disabled={Boolean(busy)} onPress={onManage}>
            <Text style={styles.primaryText}>
              {busy === 'manage' ? 'Opening…' : 'Manage subscription'}
            </Text>
          </Pressable>
          <Pressable style={styles.secondary} onPress={() => router.back()}>
            <Text style={styles.secondaryText}>Back</Text>
          </Pressable>
        </View>
      ) : (
        <>
          {unavailableReason ? (
            <View style={styles.warnCard}>
              <Text style={styles.warnTitle}>Purchases need a device build</Text>
              <Text style={styles.warn}>{unavailableReason}</Text>
              {Platform.OS === 'web' ? (
                <Text style={styles.warnHint}>
                  On this machine: build an Android APK with{'\n'}
                  eas build -p android --profile development{'\n'}
                  then install it and run{'\n'}
                  npx expo start --dev-client
                </Text>
              ) : null}
            </View>
          ) : null}

          {!user ? (
            <Pressable style={styles.primary} onPress={() => router.push('/auth')}>
              <Text style={styles.primaryText}>Sign in to purchase</Text>
            </Pressable>
          ) : null}

          {configured ? (
            <Pressable
              style={styles.primary}
              disabled={Boolean(busy) || !user}
              onPress={onShowNativePaywall}
            >
              <Text style={styles.primaryText}>
                {busy === 'native' ? 'Opening paywall…' : 'Show RevenueCat paywall'}
              </Text>
            </Pressable>
          ) : null}

          {yearlyPackage ? (
            <Pressable
              style={[styles.plan, styles.planFeatured]}
              disabled={Boolean(busy) || !canPurchase}
              onPress={() => onBuy('yearly')}
            >
              <View style={styles.planHeader}>
                <Text style={styles.planName}>Yearly</Text>
                <Text style={styles.badge}>BEST VALUE</Text>
              </View>
              <Text style={styles.price}>{yearlyPackage.product.priceString}</Text>
              <Text style={styles.planHint}>Billed yearly</Text>
              <Text style={styles.cta}>
                {busy === 'yearly' ? 'Working…' : `Continue · ${yearlyPackage.product.priceString}`}
              </Text>
            </Pressable>
          ) : null}

          {monthlyPackage ? (
            <Pressable
              style={styles.plan}
              disabled={Boolean(busy) || !canPurchase}
              onPress={() => onBuy('monthly')}
            >
              <Text style={styles.planName}>Monthly</Text>
              <Text style={styles.price}>{monthlyPackage.product.priceString}</Text>
              <Text style={styles.planHint}>Billed monthly</Text>
              <Text style={styles.cta}>
                {busy === 'monthly' ? 'Working…' : `Continue · ${monthlyPackage.product.priceString}`}
              </Text>
            </Pressable>
          ) : null}

          {configured && user && !yearlyPackage && !monthlyPackage ? (
            <Text style={styles.warn}>
              No yearly/monthly packages on the current offering. In RevenueCat → Offerings, attach
              packages with identifiers `yearly` and `monthly` (or Annual/Monthly types).
            </Text>
          ) : null}

          {configured ? (
            <Pressable style={styles.secondary} disabled={Boolean(busy)} onPress={onRestore}>
              <Text style={styles.secondaryText}>
                {busy === 'restore' ? 'Restoring…' : 'Restore purchases'}
              </Text>
            </Pressable>
          ) : (
            <Pressable style={styles.secondary} onPress={() => router.back()}>
              <Text style={styles.secondaryText}>Back</Text>
            </Pressable>
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, padding: spacing.lg },
  center: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  kicker: {
    fontFamily: 'DMSans_500Medium',
    color: colors.hardwoodSoft,
    fontSize: 12,
    letterSpacing: 1,
  },
  title: {
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 42,
    color: colors.chalk,
    letterSpacing: 1,
    marginTop: 4,
  },
  sub: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalkMuted,
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  warnCard: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bgCard,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  warnTitle: {
    fontFamily: 'DMSans_700Bold',
    color: colors.hardwoodSoft,
    fontSize: 16,
    marginBottom: 8,
  },
  warn: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalkMuted,
    lineHeight: 20,
  },
  warnHint: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalk,
    lineHeight: 20,
    marginTop: 12,
    fontSize: 13,
  },
  plan: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bgCard,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: 12,
  },
  planFeatured: { borderColor: colors.hardwoodSoft },
  planHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  planName: { fontFamily: 'DMSans_700Bold', color: colors.chalk, fontSize: 18 },
  badge: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 10,
    color: colors.bg,
    backgroundColor: colors.hardwoodSoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: 'hidden',
  },
  price: {
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 34,
    color: colors.hardwoodSoft,
    marginTop: 6,
  },
  planHint: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, marginTop: 2 },
  cta: {
    fontFamily: 'DMSans_700Bold',
    color: colors.chalk,
    marginTop: 12,
  },
  primary: {
    backgroundColor: colors.hardwood,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryText: { fontFamily: 'DMSans_700Bold', color: colors.chalk },
  secondary: { paddingVertical: 14, alignItems: 'center' },
  secondaryText: {
    fontFamily: 'DMSans_500Medium',
    color: colors.hardwoodSoft,
    textDecorationLine: 'underline',
  },
  activeCard: {
    borderWidth: 1,
    borderColor: colors.hardwoodSoft,
    borderRadius: 14,
    padding: spacing.md,
    backgroundColor: colors.bgCard,
  },
  activeTitle: { fontFamily: 'DMSans_700Bold', color: colors.hardwoodSoft, fontSize: 18 },
  activeBody: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, marginTop: 6, marginBottom: 12 },
});
