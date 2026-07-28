import React, { useMemo } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient as LinearGradientRaw } from 'expo-linear-gradient';
import { Link, router } from 'expo-router';
import { PLAYS, CATEGORY_LABELS, type PlayCategory } from '@hoopcraft/shared';
import { asComponent } from '../../src/lib/asComponent';
import { CourtCanvas } from '../../src/components/CourtCanvas';
import { useAuth } from '../../src/providers/AuthProvider';
import { colors, spacing } from '../../src/theme';

const LinearGradient = asComponent<{
  colors: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  style?: object;
}>(LinearGradientRaw);

const featured = PLAYS.filter((p) =>
  ['back-cut', 'pick-roll', 'double-drag', 'spain', 'floppy', 'zipper'].includes(p.slug),
);

/** Stable daily pick from the catalog (same for everyone on a given local date). */
function playOfTheDay(date = new Date()) {
  const key = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return PLAYS[hash % PLAYS.length] ?? PLAYS[0];
}

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const { user, configured } = useAuth();
  const courtWidth = Math.min(width - 24, 560);
  const spotlight = useMemo(() => playOfTheDay(), []);

  const categories = useMemo(
    () =>
      (Object.keys(CATEGORY_LABELS) as PlayCategory[]).map((key) => ({
        key,
        label: CATEGORY_LABELS[key],
        count: PLAYS.filter((p) => p.category === key).length,
      })),
    [],
  );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <LinearGradient
        colors={['#1B3A2A', '#0F1A14']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <Text style={styles.brand}>HOOPCRAFT</Text>
        <Text style={styles.tagline}>
          Learn basketball actions the way coaches draw them — then call them live.
        </Text>
        <View style={styles.ctaRow}>
          <Pressable style={styles.ctaPrimary} onPress={() => router.push('/library')}>
            <Text style={styles.ctaPrimaryText}>Browse plays</Text>
          </Pressable>
          <Pressable style={styles.ctaSecondary} onPress={() => router.push('/quiz')}>
            <Text style={styles.ctaSecondaryText}>Call It</Text>
          </Pressable>
        </View>
      </LinearGradient>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tonight&apos;s chalkboard</Text>
        <Text style={styles.sectionSub}>
          {spotlight.name} — tap the court to open it in Learn.
        </Text>
        <Pressable onPress={() => router.push(`/play/${spotlight.slug}`)}>
          <CourtCanvas frame={spotlight.frames[0]} width={courtWidth} loop />
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Start here</Text>
        <View style={styles.chipWrap}>
          {featured.map((play) => (
            <Pressable
              key={play.id}
              style={styles.chip}
              onPress={() => router.push(`/play/${play.slug}`)}
            >
              <Text style={styles.chipText}>{play.name}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>By family</Text>
        <View style={styles.grid}>
          {categories.map((cat) => (
            <Pressable
              key={cat.key}
              style={styles.catCard}
              onPress={() => router.push({ pathname: '/library', params: { category: cat.key } })}
            >
              <Text style={styles.catCount}>{cat.count}</Text>
              <Text style={styles.catLabel}>{cat.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.accountRow}>
        <Text style={styles.accountText}>
          {configured
            ? user
              ? `Signed in as ${user.email}`
              : 'Sign in to sync mastery across devices'
            : 'Offline mode — add Supabase keys to sync progress'}
        </Text>
        <View style={styles.accountLinks}>
          <Link href="/settings" style={styles.accountLink}>
            Settings
          </Link>
          <Text style={styles.accountSep}>·</Text>
          <Link href="/auth" style={styles.accountLink}>
            Account
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingBottom: 40 },
  hero: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  brand: {
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 56,
    color: colors.chalk,
    letterSpacing: 2,
  },
  tagline: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 16,
    lineHeight: 24,
    color: colors.chalkMuted,
    marginTop: spacing.sm,
    maxWidth: 360,
  },
  ctaRow: { flexDirection: 'row', gap: 12, marginTop: spacing.lg },
  ctaPrimary: {
    backgroundColor: colors.hardwood,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
  },
  ctaPrimaryText: { fontFamily: 'DMSans_700Bold', color: colors.chalk },
  ctaSecondary: {
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
  },
  ctaSecondaryText: { fontFamily: 'DMSans_700Bold', color: colors.chalk },
  section: { paddingHorizontal: spacing.lg, marginTop: spacing.xl },
  sectionTitle: {
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 28,
    color: colors.chalk,
    letterSpacing: 1,
  },
  sectionSub: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalkMuted,
    marginBottom: spacing.md,
    marginTop: 4,
  },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    backgroundColor: colors.bgCard,
    borderColor: colors.border,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  chipText: { fontFamily: 'DMSans_500Medium', color: colors.chalk, fontSize: 13 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: spacing.sm },
  catCard: {
    width: '47%',
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  catCount: { fontFamily: 'BebasNeue_400Regular', fontSize: 32, color: colors.hardwoodSoft },
  catLabel: { fontFamily: 'DMSans_500Medium', color: colors.chalk, marginTop: 2 },
  accountRow: {
    marginTop: spacing.xl,
    marginHorizontal: spacing.lg,
    padding: spacing.md,
    borderRadius: 12,
    backgroundColor: colors.bgElevated,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 8,
  },
  accountText: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, fontSize: 13 },
  accountLinks: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  accountSep: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted },
  accountLink: { fontFamily: 'DMSans_700Bold', color: colors.hardwoodSoft },
});
