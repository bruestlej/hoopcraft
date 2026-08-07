import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { PLAYS, CATEGORY_LABELS, type PlayCategory } from '@hoopcraft/shared';
import { useMyProgress, useEntitlement } from '../../src/lib/api';
import { useAuth } from '../../src/providers/AuthProvider';
import { colors, spacing } from '../../src/theme';

export default function ProgressScreen() {
  const { data: items = [] } = useMyProgress();
  const { data: entitlement } = useEntitlement();
  const { user, configured } = useAuth();
  const isPro = entitlement?.isPro ?? false;

  const studied = items.length;
  const mastered = items.filter((i: { mastery?: number }) => (i.mastery ?? 0) >= 80).length;
  const avg =
    studied === 0
      ? 0
      : Math.round(
          items.reduce((sum: number, i: { mastery?: number }) => sum + (i.mastery ?? 0), 0) / studied,
        );

  const coverage = useMemo(() => {
    return (Object.keys(CATEGORY_LABELS) as PlayCategory[]).map((key) => {
      const total = PLAYS.filter((p) => p.category === key).length;
      const seen = items.filter((i: { play_id?: string }) => {
        const play = PLAYS.find((p) => p.id === i.play_id);
        return play?.category === key;
      }).length;
      return { key, label: CATEGORY_LABELS[key], total, seen };
    });
  }, [items]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Your floor IQ</Text>
      <Text style={styles.sub}>
        {configured
          ? user
            ? isPro
              ? 'Pro — mastery syncs to your HoopCraft account'
              : 'Free — progress stays on this device. Pro unlocks cloud sync.'
            : 'Sign in + Pro unlocks cloud mastery tracking'
          : 'Local preview — connect Supabase to persist progress'}
      </Text>

      <View style={styles.statRow}>
        <Stat label="Studied" value={String(studied)} />
        <Stat label="Mastered" value={String(mastered)} />
        <Stat label="Avg" value={`${avg}%`} />
      </View>

      <Text style={styles.section}>Catalog coverage</Text>
      {coverage.map((c) => {
        const pct = c.total ? Math.round((c.seen / c.total) * 100) : 0;
        return (
          <View key={c.key} style={styles.barCard}>
            <View style={styles.barHeader}>
              <Text style={styles.barLabel}>{c.label}</Text>
              <Text style={styles.barMeta}>
                {c.seen}/{c.total}
              </Text>
            </View>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${pct}%` }]} />
            </View>
          </View>
        );
      })}

      <Text style={styles.section}>Full catalog</Text>
      <Text style={styles.sub}>{PLAYS.length} actions ready offline, always.</Text>
    </ScrollView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: 48 },
  title: { fontFamily: 'BebasNeue_400Regular', fontSize: 40, color: colors.chalk },
  sub: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, marginBottom: spacing.lg },
  statRow: { flexDirection: 'row', gap: 10 },
  stat: {
    flex: 1,
    backgroundColor: colors.bgCard,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  statValue: { fontFamily: 'BebasNeue_400Regular', fontSize: 34, color: colors.hardwoodSoft },
  statLabel: { fontFamily: 'DMSans_500Medium', color: colors.chalkMuted },
  section: {
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 26,
    color: colors.chalk,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  barCard: { marginBottom: 12 },
  barHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  barLabel: { fontFamily: 'DMSans_700Bold', color: colors.chalk },
  barMeta: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted },
  barTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: colors.bgElevated,
    overflow: 'hidden',
  },
  barFill: { height: 10, backgroundColor: colors.hardwoodSoft },
});
