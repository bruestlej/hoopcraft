import React, { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import {
  CATEGORY_LABELS,
  PLAYS,
  type Difficulty,
  type Play,
} from '@hoopcraft/shared';
import { CourtCanvas } from '../../src/components/CourtCanvas';
import { usePlay, useRecordView, unlockCatalogPlay } from '../../src/lib/api';
import { useOpenPaywall } from '../../src/lib/openPaywall';
import { useIsPro } from '../../src/lib/useIsPro';
import { useDiagramSettings } from '../../src/providers/DiagramSettingsProvider';
import { colors, spacing } from '../../src/theme';

const DIFFICULTY_ORDER: Record<Difficulty, number> = {
  intro: 0,
  intermediate: 1,
  advanced: 2,
};

function buildPlaySequence(category?: string): Play[] {
  if (category && category in CATEGORY_LABELS) {
    return PLAYS.filter((p) => p.category === category).sort((a, b) => {
      const byDiff = DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty];
      if (byDiff !== 0) return byDiff;
      return a.name.localeCompare(b.name);
    });
  }
  return [...PLAYS].sort((a, b) => a.index - b.index);
}

export default function PlayDetailScreen() {
  const { slug, category: categoryParam } = useLocalSearchParams<{
    slug: string;
    category?: string | string[];
  }>();
  const category = Array.isArray(categoryParam) ? categoryParam[0] : categoryParam;
  const { data: remotePlay, isLoading } = usePlay(slug);
  const isPro = useIsPro();
  const play = remotePlay ? unlockCatalogPlay(remotePlay, isPro) : undefined;
  const { settings } = useDiagramSettings();
  const { width } = useWindowDimensions();
  const [frameIndex, setFrameIndex] = useState(0);
  const [replayToken, setReplayToken] = useState(0);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const openPaywall = useOpenPaywall();
  const recordView = useRecordView();

  useEffect(() => {
    if (play) recordView.mutate(play.id);
  }, [play?.id]);

  useEffect(() => {
    setFrameIndex(0);
    setReplayToken(0);
    setUpgradeOpen(false);
  }, [slug]);

  const sequence = useMemo(() => buildPlaySequence(category), [category]);
  const playIndex = useMemo(
    () => (play ? sequence.findIndex((p) => p.id === play.id) : -1),
    [play, sequence],
  );
  const prevPlay = playIndex > 0 ? sequence[playIndex - 1] : undefined;
  const nextPlay =
    playIndex >= 0 && playIndex < sequence.length - 1 ? sequence[playIndex + 1] : undefined;

  const locked = Boolean(play?.locked);
  const frame = play?.frames[frameIndex];
  const courtWidth = Math.min(width - 24, 640);
  const playLabel = replayToken === 0 ? 'Play' : 'Replay';
  const pathDisplay = settings.pathDisplay;

  const tip = useMemo(() => play?.coachingTips?.[0], [play]);

  if (isLoading || !play || !frame) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>{isLoading ? 'Loading play…' : 'Play not found'}</Text>
      </View>
    );
  }

  function goToFrame(next: number) {
    if (locked) {
      setUpgradeOpen(true);
      return;
    }
    setFrameIndex(next);
    setReplayToken(0);
  }

  function goToPlay(target: Play) {
    router.replace({
      pathname: '/play/[slug]',
      params: category ? { slug: target.slug, category } : { slug: target.slug },
    });
  }

  function onPlayPress() {
    if (locked) {
      setUpgradeOpen(true);
      return;
    }
    setReplayToken((t) => t + 1);
  }

  function onUnlock() {
    setUpgradeOpen(false);
    // Native RevenueCat paywall cannot present over a React Native Modal window
    // or the UI freezes until the app is killed. Wait for this overlay to unmount.
    setTimeout(() => {
      void openPaywall();
    }, 50);
  }

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>
          {CATEGORY_LABELS[play.category]} · {play.difficulty.toUpperCase()}
          {sequence.length > 1 && playIndex >= 0 ? ` · ${playIndex + 1}/${sequence.length}` : ''}
          {locked ? ' · PRO' : ''}
        </Text>
        <Text style={styles.title}>{play.name}</Text>
        {play.aliases.length ? (
          <Text style={styles.aliases}>Also called: {play.aliases.join(', ')}</Text>
        ) : null}

        <View style={styles.courtWrap}>
          <CourtCanvas
            frame={frame}
            width={courtWidth}
            replayToken={locked ? 0 : replayToken}
            autoPlay={false}
            pathDisplay={pathDisplay}
          />
          {locked ? (
            <Pressable
              style={styles.lockOverlay}
              onPress={() => setUpgradeOpen(true)}
              accessibilityRole="button"
              accessibilityLabel="Unlock to run this action"
            >
              <View style={styles.lockPill}>
                <Text style={styles.lockPillTitle}>Unlock to run this action</Text>
                <Text style={styles.lockPillBody}>Setup preview · Pro runs the full path</Text>
              </View>
            </Pressable>
          ) : null}
        </View>
        {!locked && pathDisplay === 'current' ? (
          <Text style={styles.pathHint}>Path display: Current action</Text>
        ) : null}

        <View style={styles.controls}>
          {!locked && play.frames.length > 1 ? (
            <Pressable
              style={[styles.ctrlBtn, frameIndex === 0 && styles.ctrlBtnDisabled]}
              onPress={() => goToFrame(Math.max(0, frameIndex - 1))}
              disabled={frameIndex === 0}
            >
              <Text style={styles.ctrlText}>Prev option</Text>
            </Pressable>
          ) : null}
          <Pressable
            style={[styles.ctrlBtn, locked && styles.ctrlBtnLocked]}
            onPress={onPlayPress}
          >
            <Text style={styles.ctrlText}>{locked ? 'Unlock to play' : playLabel}</Text>
          </Pressable>
          {!locked && play.frames.length > 1 ? (
            <Pressable
              style={[
                styles.ctrlBtn,
                frameIndex >= play.frames.length - 1 && styles.ctrlBtnDisabled,
              ]}
              onPress={() => goToFrame(Math.min(play.frames.length - 1, frameIndex + 1))}
              disabled={frameIndex >= play.frames.length - 1}
            >
              <Text style={styles.ctrlText}>Next option</Text>
            </Pressable>
          ) : null}
        </View>

        <View style={styles.playNav}>
          <Pressable
            style={[styles.playNavBtn, !prevPlay && styles.ctrlBtnDisabled]}
            onPress={() => prevPlay && goToPlay(prevPlay)}
            disabled={!prevPlay}
          >
            <Text style={styles.playNavDir}>Previous play</Text>
            <Text style={styles.playNavName} numberOfLines={1}>
              {prevPlay?.name ?? '—'}
            </Text>
          </Pressable>
          <Pressable
            style={[styles.playNavBtn, !nextPlay && styles.ctrlBtnDisabled]}
            onPress={() => nextPlay && goToPlay(nextPlay)}
            disabled={!nextPlay}
          >
            <Text style={styles.playNavDir}>Next play</Text>
            <Text style={styles.playNavName} numberOfLines={1}>
              {nextPlay?.name ?? '—'}
            </Text>
          </Pressable>
        </View>

        {!locked && play.frames.length > 1 ? (
          <Text style={styles.frameLabel}>
            Option {frameIndex + 1}/{play.frames.length}
            {frame.label ? ` — ${frame.label}` : ''}
          </Text>
        ) : !locked && frame.label ? (
          <Text style={styles.frameLabel}>{frame.label}</Text>
        ) : null}
        {!locked && (frame.caption || play.definition) ? (
          <Text style={styles.caption}>{frame.caption ?? play.definition}</Text>
        ) : null}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Definition</Text>
          <Text style={styles.cardBody}>{play.definition}</Text>
        </View>

        {tip ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Coach tip</Text>
            <Text style={styles.cardBody}>{tip}</Text>
          </View>
        ) : null}
      </ScrollView>

      {upgradeOpen ? (
        <View style={styles.sheetBackdrop}>
          <Pressable
            style={StyleSheet.absoluteFillObject}
            onPress={() => setUpgradeOpen(false)}
            accessibilityRole="button"
            accessibilityLabel="Dismiss"
          />
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetKicker}>HOOPCRAFT PRO</Text>
            <Text style={styles.sheetTitle}>Unlock the full floor</Text>
            <Text style={styles.sheetBody}>
              Free: 25 intros + 1 Call It a day. Pro: all 108 plays, unlimited Call It, and cloud
              sync.
            </Text>
            <Pressable style={styles.sheetPrimary} onPress={onUnlock}>
              <Text style={styles.sheetPrimaryText}>Unlock Pro</Text>
            </Pressable>
            <Pressable style={styles.sheetSecondary} onPress={() => setUpgradeOpen(false)}>
              <Text style={styles.sheetSecondaryText}>Not now</Text>
            </Pressable>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: 48, gap: 10 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  muted: { color: colors.chalkMuted, fontFamily: 'DMSans_400Regular' },
  kicker: { fontFamily: 'DMSans_500Medium', color: colors.hardwoodSoft, fontSize: 12, letterSpacing: 1 },
  title: { fontFamily: 'BebasNeue_400Regular', fontSize: 42, color: colors.chalk, letterSpacing: 1 },
  aliases: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, marginBottom: 8 },
  courtWrap: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
    alignSelf: 'center',
  },
  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 26, 20, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  lockPill: {
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.hardwoodSoft,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    maxWidth: 280,
  },
  lockPillTitle: {
    fontFamily: 'DMSans_700Bold',
    color: colors.chalk,
    fontSize: 15,
    textAlign: 'center',
  },
  lockPillBody: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalkMuted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
  pathHint: {
    fontFamily: 'DMSans_500Medium',
    color: colors.hardwoodSoft,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
  controls: { flexDirection: 'row', gap: 8, marginTop: 8 },
  ctrlBtn: {
    flex: 1,
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  ctrlBtnLocked: {
    borderColor: colors.hardwoodSoft,
    backgroundColor: colors.hardwood,
  },
  ctrlBtnDisabled: { opacity: 0.4 },
  ctrlText: { fontFamily: 'DMSans_700Bold', color: colors.chalk, fontSize: 13 },
  playNav: { flexDirection: 'row', gap: 8 },
  playNavBtn: {
    flex: 1,
    backgroundColor: colors.bgElevated,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  playNavDir: {
    fontFamily: 'DMSans_500Medium',
    color: colors.chalkMuted,
    fontSize: 11,
    marginBottom: 2,
  },
  playNavName: { fontFamily: 'DMSans_700Bold', color: colors.chalk, fontSize: 14 },
  frameLabel: { fontFamily: 'DMSans_700Bold', color: colors.chalk, marginTop: 8 },
  caption: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, lineHeight: 22 },
  card: {
    marginTop: 8,
    backgroundColor: colors.bgCard,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  cardTitle: { fontFamily: 'BebasNeue_400Regular', fontSize: 22, color: colors.hardwoodSoft },
  cardBody: { fontFamily: 'DMSans_400Regular', color: colors.chalk, lineHeight: 22, marginTop: 4 },
  sheetBackdrop: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },
  sheet: {
    backgroundColor: colors.bgElevated,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: spacing.md,
  },
  sheetKicker: {
    fontFamily: 'DMSans_500Medium',
    color: colors.hardwoodSoft,
    fontSize: 12,
    letterSpacing: 1,
  },
  sheetTitle: {
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 34,
    color: colors.chalk,
    letterSpacing: 1,
    marginTop: 4,
  },
  sheetBody: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalkMuted,
    lineHeight: 22,
    marginTop: 8,
    marginBottom: spacing.lg,
  },
  sheetPrimary: {
    backgroundColor: colors.hardwood,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  sheetPrimaryText: { fontFamily: 'DMSans_700Bold', color: colors.chalk },
  sheetSecondary: { paddingVertical: 14, alignItems: 'center' },
  sheetSecondaryText: {
    fontFamily: 'DMSans_500Medium',
    color: colors.hardwoodSoft,
    textDecorationLine: 'underline',
  },
});
