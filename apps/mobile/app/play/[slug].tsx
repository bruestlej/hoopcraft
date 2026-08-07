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
import { usePlay, useRecordView, type CatalogPlay } from '../../src/lib/api';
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
  const { data: play, isLoading } = usePlay(slug);
  const { settings } = useDiagramSettings();
  const { width } = useWindowDimensions();
  const [frameIndex, setFrameIndex] = useState(0);
  const [replayToken, setReplayToken] = useState(0);
  const recordView = useRecordView();

  useEffect(() => {
    if (play) recordView.mutate(play.id);
  }, [play?.id]);

  useEffect(() => {
    setFrameIndex(0);
    setReplayToken(0);
  }, [slug]);

  const sequence = useMemo(() => buildPlaySequence(category), [category]);
  const playIndex = useMemo(
    () => (play ? sequence.findIndex((p) => p.id === play.id) : -1),
    [play, sequence],
  );
  const prevPlay = playIndex > 0 ? sequence[playIndex - 1] : undefined;
  const nextPlay =
    playIndex >= 0 && playIndex < sequence.length - 1 ? sequence[playIndex + 1] : undefined;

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
    setFrameIndex(next);
    setReplayToken(0);
  }

  function goToPlay(target: Play) {
    router.replace({
      pathname: '/play/[slug]',
      params: category ? { slug: target.slug, category } : { slug: target.slug },
    });
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>
        {CATEGORY_LABELS[play.category]} · {play.difficulty.toUpperCase()}
        {sequence.length > 1 && playIndex >= 0 ? ` · ${playIndex + 1}/${sequence.length}` : ''}
      </Text>
      <Text style={styles.title}>{play.name}</Text>
      {(play as CatalogPlay).locked ? (
        <View style={styles.lockBanner}>
          <Text style={styles.lockTitle}>Pro action</Text>
          <Text style={styles.lockBody}>
            Preview only on Free. HoopCraft Pro unlocks the full animation, tips, and cloud mastery.
          </Text>
          <Pressable style={styles.unlockBtn} onPress={() => router.push('/paywall')}>
            <Text style={styles.unlockText}>Unlock Pro</Text>
          </Pressable>
        </View>
      ) : null}
      {play.aliases.length ? (
        <Text style={styles.aliases}>Also called: {play.aliases.join(', ')}</Text>
      ) : null}

      <CourtCanvas
        frame={frame}
        width={courtWidth}
        replayToken={replayToken}
        autoPlay={false}
        pathDisplay={pathDisplay}
      />
      {pathDisplay === 'current' ? (
        <Text style={styles.pathHint}>Path display: Current action</Text>
      ) : null}

      <View style={styles.controls}>
        {play.frames.length > 1 ? (
          <Pressable
            style={[styles.ctrlBtn, frameIndex === 0 && styles.ctrlBtnDisabled]}
            onPress={() => goToFrame(Math.max(0, frameIndex - 1))}
            disabled={frameIndex === 0}
          >
            <Text style={styles.ctrlText}>Prev option</Text>
          </Pressable>
        ) : null}
        <Pressable style={styles.ctrlBtn} onPress={() => setReplayToken((t) => t + 1)}>
          <Text style={styles.ctrlText}>{playLabel}</Text>
        </Pressable>
        {play.frames.length > 1 ? (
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

      {play.frames.length > 1 ? (
        <Text style={styles.frameLabel}>
          Option {frameIndex + 1}/{play.frames.length}
          {frame.label ? ` — ${frame.label}` : ''}
        </Text>
      ) : frame.label ? (
        <Text style={styles.frameLabel}>{frame.label}</Text>
      ) : null}
      <Text style={styles.caption}>{frame.caption ?? play.definition}</Text>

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
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: 48, gap: 10 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  muted: { color: colors.chalkMuted, fontFamily: 'DMSans_400Regular' },
  kicker: { fontFamily: 'DMSans_500Medium', color: colors.hardwoodSoft, fontSize: 12, letterSpacing: 1 },
  title: { fontFamily: 'BebasNeue_400Regular', fontSize: 42, color: colors.chalk, letterSpacing: 1 },
  lockBanner: {
    marginTop: 8,
    marginBottom: 10,
    padding: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.hardwoodSoft,
    backgroundColor: colors.bgCard,
  },
  lockTitle: {
    fontFamily: 'DMSans_700Bold',
    color: colors.hardwoodSoft,
    marginBottom: 4,
  },
  lockBody: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalkMuted,
    lineHeight: 20,
  },
  unlockBtn: {
    marginTop: 12,
    alignSelf: 'flex-start',
    backgroundColor: colors.hardwood,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  unlockText: { fontFamily: 'DMSans_700Bold', color: colors.chalk },
  aliases: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, marginBottom: 8 },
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
});
