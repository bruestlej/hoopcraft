import React from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { PAYWALL_RESULT } from 'react-native-purchases-ui';
import { useEntitlement } from '../src/lib/api';
import { alertPurchaseError, usePurchases } from '../src/providers/PurchasesProvider';
import { useAuth } from '../src/providers/AuthProvider';
import { colors, spacing } from '../src/theme';

/**
 * In-app fallback when the native RevenueCat paywall cannot run
 * (web, Expo Go, or missing offering). Native builds should
 * call `useOpenPaywall()` so dismiss returns to the prior screen directly.
 * Purchase does not require a HoopCraft account (App Store 5.1.1(v)).
 */
export default function PaywallScreen() {
  const { user } = useAuth();
  const { data: entitlement, isFetching } = useEntitlement();
  const {
    ready,
    configured,
    unavailableReason,
    offeringsError,
    isProFromStore,
    monthlyPackage,
    yearlyPackage,
    purchasePackage,
    restore,
    presentPaywall,
    presentCustomerCenter,
    refreshOfferings,
  } = usePurchases();
  const [busy, setBusy] = React.useState<string | null>(null);

  const alreadyPro = Boolean(entitlement?.isPro || isProFromStore);
  const canPurchase = configured;

  function leavePaywall() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  async function onBuy(kind: 'yearly' | 'monthly') {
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
      leavePaywall();
    }
  }

  async function onRestore() {
    setBusy('restore');
    const err = await restore();
    setBusy(null);
    if (err) alertPurchaseError(err);
    else leavePaywall();
  }

  async function onManage() {
    setBusy('manage');
    const err = await presentCustomerCenter();
    setBusy(null);
    if (err) alertPurchaseError(err);
  }

  async function onShowNativePaywall() {
    setBusy('native');
    const result = await presentPaywall();
    setBusy(null);
    if (result === PAYWALL_RESULT.NOT_PRESENTED || result === null) return;
    leavePaywall();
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
        Free keeps 25 intro actions and one Call It round a day. Pro unlocks all 108 plays and
        unlimited Call It. An account is optional — sign in anytime to sync mastery across devices.
      </Text>

      {alreadyPro ? (
        <View style={styles.activeCard}>
          <Text style={styles.activeTitle}>HoopCraft Pro is active</Text>
          <Text style={styles.activeBody}>
            {user
              ? 'Full catalog + cloud sync are unlocked.'
              : 'Full catalog is unlocked on this device. Sign in anytime to use Pro and sync mastery on your other devices.'}
          </Text>
          <Pressable style={styles.primary} disabled={Boolean(busy)} onPress={onManage}>
            <Text style={styles.primaryText}>
              {busy === 'manage' ? 'Opening…' : 'Manage subscription'}
            </Text>
          </Pressable>
          {!user ? (
            <Pressable style={styles.secondary} onPress={() => router.push('/auth')}>
              <Text style={styles.secondaryText}>
                Optional: sign in to sync across devices
              </Text>
            </Pressable>
          ) : null}
          <Pressable style={styles.secondary} onPress={leavePaywall}>
            <Text style={styles.secondaryText}>Back</Text>
          </Pressable>
        </View>
      ) : (
        <>
          {unavailableReason ? (
            <View style={styles.warnCard}>
              <Text style={styles.warnTitle}>
                {Platform.OS === 'web' || !configured
                  ? 'Plans unavailable in this build'
                  : 'Purchases unavailable'}
              </Text>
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

          {configured && offeringsError ? (
            <View style={styles.warnCard}>
              <Text style={styles.warnTitle}>Subscription products not loading</Text>
              <Text style={styles.warn}>{offeringsError}</Text>
            </View>
          ) : null}

          {configured ? (
            <Pressable
              style={styles.primary}
              disabled={Boolean(busy)}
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

          {configured && !yearlyPackage && !monthlyPackage ? (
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
            <Pressable style={styles.secondary} onPress={leavePaywall}>
              <Text style={styles.secondaryText}>Back</Text>
            </Pressable>
          )}

          {!user ? (
            <Pressable style={styles.secondary} onPress={() => router.push('/auth')}>
              <Text style={styles.secondaryText}>
                Optional: sign in to sync Pro across devices
              </Text>
            </Pressable>
          ) : null}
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
