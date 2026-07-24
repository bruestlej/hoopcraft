import React, { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { CATEGORY_LABELS } from '@hoopcraft/shared';
import { CourtCanvas } from '../../src/components/CourtCanvas';
import { usePlay, useRecordView } from '../../src/lib/api';
import { colors, spacing } from '../../src/theme';

export default function PlayDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { data: play, isLoading } = usePlay(slug);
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

  const frame = play?.frames[frameIndex];
  const courtWidth = Math.min(width - 24, 640);
  const playLabel = replayToken === 0 ? 'Play' : 'Replay';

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

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>
        {CATEGORY_LABELS[play.category]} · {play.difficulty.toUpperCase()}
      </Text>
      <Text style={styles.title}>{play.name}</Text>
      {play.aliases.length ? (
        <Text style={styles.aliases}>Also called: {play.aliases.join(', ')}</Text>
      ) : null}

      <CourtCanvas frame={frame} width={courtWidth} replayToken={replayToken} autoPlay={false} />

      <View style={styles.controls}>
        <Pressable
          style={styles.ctrlBtn}
          onPress={() => goToFrame(Math.max(0, frameIndex - 1))}
          disabled={frameIndex === 0}
        >
          <Text style={styles.ctrlText}>Prev</Text>
        </Pressable>
        <Pressable style={styles.ctrlBtn} onPress={() => setReplayToken((t) => t + 1)}>
          <Text style={styles.ctrlText}>{playLabel}</Text>
        </Pressable>
        <Pressable
          style={styles.ctrlBtn}
          onPress={() => goToFrame(Math.min(play.frames.length - 1, frameIndex + 1))}
          disabled={frameIndex >= play.frames.length - 1}
        >
          <Text style={styles.ctrlText}>Next</Text>
        </Pressable>
      </View>

      <Text style={styles.frameLabel}>
        Frame {frameIndex + 1}/{play.frames.length}
        {frame.label ? ` — ${frame.label}` : ''}
      </Text>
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
  aliases: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, marginBottom: 8 },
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
  ctrlText: { fontFamily: 'DMSans_700Bold', color: colors.chalk },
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
