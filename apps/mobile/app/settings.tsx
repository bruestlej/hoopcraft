import React, { useState } from 'react';
import { Alert, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useDiagramSettings } from '../src/providers/DiagramSettingsProvider';
import type { PathDisplayMode } from '../src/lib/diagramSettings';
import { useEntitlement } from '../src/lib/api';
import { ACCOUNT_DELETION_URL, PRIVACY_POLICY_URL } from '../src/providers/AuthProvider';
import { alertPurchaseError, usePurchases } from '../src/providers/PurchasesProvider';
import { colors, spacing } from '../src/theme';

const OPTIONS: Array<{ key: PathDisplayMode; label: string; description: string }> = [
  {
    key: 'full',
    label: 'Full board',
    description: 'Leave every movement on the court — like a coach’s whiteboard.',
  },
  {
    key: 'current',
    label: 'Current action',
    description: 'Show only the active path. Previous strokes clear when the next action starts.',
  },
];

export default function SettingsScreen() {
  const { settings, setPathDisplay, ready } = useDiagramSettings();
  const { data: entitlement } = useEntitlement();
  const { restore, configured, isProFromStore, presentCustomerCenter } = usePurchases();
  const [busy, setBusy] = useState<string | null>(null);
  const isPro = Boolean(entitlement?.isPro || isProFromStore);

  async function onRestore() {
    setBusy('restore');
    const err = await restore();
    setBusy(null);
    if (err) alertPurchaseError(err);
    else Alert.alert('Restored', 'Your purchases were refreshed.');
  }

  async function onUpgrade() {
    // Always land on the paywall screen so web/Expo Go show the "need a device build" message.
    // Native builds still auto-open RevenueCat UI from that screen when configured.
    router.push('/paywall');
  }

  async function onManage() {
    setBusy('manage');
    const err = await presentCustomerCenter();
    setBusy(null);
    if (err) {
      // Fallback if Customer Center is not configured in RC yet
      alertPurchaseError(err);
      router.push('/paywall');
    }
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.kicker}>SUBSCRIPTION</Text>
      <Text style={styles.title}>HoopCraft Pro</Text>
      <Text style={styles.sub}>
        {isPro
          ? 'Pro is active — full catalog and cloud mastery sync.'
          : 'Unlock all 108 plays, unlimited Call It, and cloud progress.'}
      </Text>
      {isPro ? (
        <Pressable style={styles.primary} disabled={Boolean(busy)} onPress={onManage}>
          <Text style={styles.primaryText}>
            {busy === 'manage' ? 'Opening…' : 'Manage subscription'}
          </Text>
        </Pressable>
      ) : (
        <Pressable style={styles.primary} disabled={Boolean(busy)} onPress={onUpgrade}>
          <Text style={styles.primaryText}>View plans</Text>
        </Pressable>
      )}
      <Pressable
        style={styles.linkBtn}
        disabled={Boolean(busy) || !configured}
        onPress={onRestore}
      >
        <Text style={styles.legalLink}>
          {busy === 'restore' ? 'Restoring…' : 'Restore purchases'}
        </Text>
      </Pressable>

      <Text style={[styles.kicker, styles.sectionKicker]}>DIAGRAM</Text>
      <Text style={styles.title}>Path display</Text>
      <Text style={styles.sub}>
        Choose how movement paths stay on the court while a play animates.
      </Text>

      {!ready ? (
        <Text style={styles.muted}>Loading…</Text>
      ) : (
        <View style={styles.options}>
          {OPTIONS.map((opt) => {
            const active = settings.pathDisplay === opt.key;
            return (
              <Pressable
                key={opt.key}
                style={[styles.card, active && styles.cardActive]}
                onPress={() => setPathDisplay(opt.key)}
              >
                <View style={styles.cardHeader}>
                  <Text style={[styles.cardLabel, active && styles.cardLabelActive]}>{opt.label}</Text>
                  <View style={[styles.radio, active && styles.radioActive]}>
                    {active ? <View style={styles.radioDot} /> : null}
                  </View>
                </View>
                <Text style={styles.cardBody}>{opt.description}</Text>
              </Pressable>
            );
          })}
        </View>
      )}

      <Text style={[styles.kicker, styles.legalKicker]}>LEGAL</Text>
      <Pressable onPress={() => Linking.openURL(PRIVACY_POLICY_URL)}>
        <Text style={styles.legalLink}>Privacy policy</Text>
      </Pressable>
      <Pressable onPress={() => Linking.openURL(ACCOUNT_DELETION_URL)}>
        <Text style={styles.legalLink}>Account deletion</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, padding: spacing.lg },
  kicker: {
    fontFamily: 'DMSans_500Medium',
    color: colors.hardwoodSoft,
    fontSize: 12,
    letterSpacing: 1,
  },
  sectionKicker: { marginTop: spacing.xl },
  legalKicker: { marginTop: spacing.xl },
  title: {
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 40,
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
  muted: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted },
  options: { gap: 12 },
  card: {
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: spacing.md,
  },
  cardActive: { borderColor: colors.hardwood, backgroundColor: colors.bgElevated },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  cardLabel: { fontFamily: 'DMSans_700Bold', color: colors.chalk, fontSize: 16 },
  cardLabelActive: { color: colors.hardwoodSoft },
  cardBody: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, lineHeight: 20 },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: { borderColor: colors.hardwoodSoft },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.hardwoodSoft,
  },
  primary: {
    backgroundColor: colors.hardwood,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 8,
  },
  primaryText: { fontFamily: 'DMSans_700Bold', color: colors.chalk },
  linkBtn: { marginBottom: spacing.md },
  legalLink: {
    fontFamily: 'DMSans_500Medium',
    color: colors.hardwoodSoft,
    marginTop: 10,
    textDecorationLine: 'underline',
  },
});
