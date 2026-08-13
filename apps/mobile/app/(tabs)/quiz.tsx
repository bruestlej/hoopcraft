import React, { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {
  CATEGORY_LABELS,
  filterQuizPool,
  getPlayById,
  type Difficulty,
  type PlayCategory,
  type QuizQuestion,
} from '@hoopcraft/shared';
import { CourtCanvas } from '../../src/components/CourtCanvas';
import { fetchQuizRound, useSubmitQuiz } from '../../src/lib/api';
import {
  DEFAULT_QUIZ_SETUP,
  loadQuizSetup,
  saveQuizSetup,
  type QuizSetup,
} from '../../src/lib/quizSetup';
import { useOpenPaywall } from '../../src/lib/openPaywall';
import { useIsPro } from '../../src/lib/useIsPro';
import { colors, spacing } from '../../src/theme';

type Phase = 'setup' | 'playing' | 'done';

const DIFFICULTY_OPTIONS: Array<{ key: Difficulty | 'all'; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'intro', label: 'Intro' },
  { key: 'intermediate', label: 'Intermediate' },
  { key: 'advanced', label: 'Advanced' },
];

const COUNT_OPTIONS: Array<QuizSetup['count']> = [5, 8, 12];

const CATEGORY_KEYS = Object.keys(CATEGORY_LABELS) as PlayCategory[];

export default function QuizScreen() {
  const submit = useSubmitQuiz();
  const { width } = useWindowDimensions();
  const [phase, setPhase] = useState<Phase>('setup');
  const [setup, setSetup] = useState<QuizSetup>(DEFAULT_QUIZ_SETUP);
  const [prefsReady, setPrefsReady] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [replayToken, setReplayToken] = useState(0);
  const openPaywall = useOpenPaywall();
  const isPro = useIsPro();

  useEffect(() => {
    loadQuizSetup().then((saved) => {
      setSetup(saved);
      setPrefsReady(true);
    });
  }, []);

  useEffect(() => {
    setReplayToken(0);
  }, [index]);

  const poolSize = useMemo(
    () =>
      filterQuizPool({
        categories: setup.categories,
        difficulty: setup.difficulty,
      }).length,
    [setup.categories, setup.difficulty],
  );

  const question = questions[index];
  const play = question ? getPlayById(question.playId) : undefined;
  const frame = play?.frames[question?.frameIndex ?? 0];
  const courtWidth = Math.min(width - 24, 560);

  const progressLabel = useMemo(
    () => (questions.length ? `${index + 1} / ${questions.length}` : '—'),
    [index, questions.length],
  );

  function toggleCategory(key: PlayCategory) {
    setSetup((prev) => {
      const selected = new Set(prev.categories);
      if (selected.has(key)) selected.delete(key);
      else selected.add(key);
      return { ...prev, categories: [...selected] };
    });
  }

  function setAllCategories() {
    setSetup((prev) => ({ ...prev, categories: [] }));
  }

  async function startRound(nextSetup: QuizSetup = setup) {
    const size = filterQuizPool({
      categories: nextSetup.categories,
      difficulty: nextSetup.difficulty,
    }).length;
    if (size <= 0) {
      setLoadError('No plays match this setup. Widen category or level.');
      setPhase('setup');
      return;
    }
    setLoading(true);
    setLoadError(null);
    setShowUpgrade(false);
    await saveQuizSetup(nextSetup);
    setSetup(nextSetup);
    const round = await fetchQuizRound(
      {
        count: nextSetup.count,
        categories: nextSetup.categories,
        difficulty: nextSetup.difficulty,
      },
      { isPro },
    );
    setLoading(false);
    if (!round.ok) {
      setLoadError(round.message);
      setShowUpgrade(round.code === 'FREE_QUIZ_LIMIT');
      setPhase('setup');
      return;
    }
    if (!round.questions.length) {
      setLoadError('No plays match this setup. Widen category or level.');
      setPhase('setup');
      return;
    }
    setQuestions(round.questions);
    setIndex(0);
    setScore(0);
    setSelected(null);
    setPhase('playing');
  }

  function endRound() {
    setSelected(null);
    setQuestions([]);
    setIndex(0);
    setScore(0);
    setReplayToken(0);
    setLoadError(null);
    setPhase('setup');
  }

  async function onPick(answer: string) {
    if (!question || selected) return;
    setSelected(answer);
    const result = await submit.mutateAsync({
      playId: question.playId,
      answer,
      correctAnswer: question.correctAnswer,
    });
    if (result.correct) setScore((s) => s + 1);

    setTimeout(() => {
      if (index >= questions.length - 1) {
        setPhase('done');
      } else {
        setIndex((i) => i + 1);
        setSelected(null);
      }
    }, 700);
  }

  if (!prefsReady) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Loading Call It…</Text>
      </View>
    );
  }

  if (phase === 'setup') {
    const allCategories = setup.categories.length === 0;
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.setupContent}>
        <Text style={styles.kicker}>CALL IT</Text>
        <Text style={styles.setupTitle}>Build your round</Text>
        <Text style={styles.setupSub}>
          Pick a family and level — distractors stay in the same pool.
        </Text>

        <Text style={styles.sectionLabel}>What to study</Text>
        <View style={styles.chipWrap}>
          <Chip label="All" active={allCategories} onPress={setAllCategories} />
          {CATEGORY_KEYS.map((key) => (
            <Chip
              key={key}
              label={CATEGORY_LABELS[key]}
              active={!allCategories && setup.categories.includes(key)}
              onPress={() => toggleCategory(key)}
            />
          ))}
        </View>

        <Text style={styles.sectionLabel}>Level</Text>
        <View style={styles.chipWrap}>
          {DIFFICULTY_OPTIONS.map((opt) => (
            <Chip
              key={opt.key}
              label={opt.label}
              active={setup.difficulty === opt.key}
              onPress={() => setSetup((prev) => ({ ...prev, difficulty: opt.key }))}
            />
          ))}
        </View>

        <Text style={styles.sectionLabel}>Round length</Text>
        <View style={styles.chipWrap}>
          {COUNT_OPTIONS.map((count) => (
            <Chip
              key={count}
              label={String(count)}
              active={setup.count === count}
              onPress={() => setSetup((prev) => ({ ...prev, count }))}
            />
          ))}
        </View>

        <Text style={styles.poolMeta}>
          {poolSize} play{poolSize === 1 ? '' : 's'} in pool
          {poolSize > 0 && poolSize < setup.count
            ? ` · round will use ${poolSize}`
            : ''}
        </Text>

        {loadError ? <Text style={styles.error}>{loadError}</Text> : null}
        {showUpgrade ? (
          <Pressable style={styles.upgradeBtn} onPress={() => void openPaywall()}>
            <Text style={styles.upgradeText}>Unlock Pro for unlimited Call It</Text>
          </Pressable>
        ) : null}

        <Pressable
          style={[styles.primary, (loading || poolSize === 0) && styles.primaryDisabled]}
          onPress={() => startRound()}
          disabled={loading || poolSize === 0}
        >
          <Text style={styles.primaryText}>{loading ? 'Drawing up…' : 'Start round'}</Text>
        </Pressable>
      </ScrollView>
    );
  }

  if (phase === 'done') {
    return (
      <View style={styles.center}>
        <Text style={styles.scoreTitle}>Session complete</Text>
        <Text style={styles.scoreValue}>
          {score}/{questions.length}
        </Text>
        <Text style={styles.muted}>Keep calling actions until the floor feels automatic.</Text>
        <Pressable style={styles.primary} onPress={() => startRound()} disabled={loading}>
          <Text style={styles.primaryText}>{loading ? 'Drawing up…' : 'Same setup again'}</Text>
        </Pressable>
        <Pressable style={styles.secondary} onPress={() => setPhase('setup')}>
          <Text style={styles.secondaryText}>Change setup</Text>
        </Pressable>
      </View>
    );
  }

  if (loading && !question) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Drawing up the quiz…</Text>
      </View>
    );
  }

  if (!question || !play || !frame) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>No quiz loaded.</Text>
        <Pressable style={styles.primary} onPress={() => setPhase('setup')}>
          <Text style={styles.primaryText}>Back to setup</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.playContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.kicker}>CALL IT</Text>
        <View style={styles.headerRight}>
          <Text style={styles.progress}>{progressLabel}</Text>
          <Pressable onPress={endRound} hitSlop={8}>
            <Text style={styles.endRound}>End round</Text>
          </Pressable>
        </View>
      </View>
      <Text style={styles.prompt}>{question.prompt}</Text>
      <View style={styles.courtWrap}>
        <CourtCanvas frame={frame} width={courtWidth} replayToken={replayToken} />
        <Pressable style={styles.replayBtn} onPress={() => setReplayToken((t) => t + 1)}>
          <Text style={styles.replayText}>Replay</Text>
        </Pressable>
      </View>
      <View style={styles.choices}>
        {question.choices.map((choice: string) => {
          const isSel = selected === choice;
          const isCorrect = choice === question.correctAnswer;
          const show = Boolean(selected);
          return (
            <Pressable
              key={choice}
              style={[
                styles.choice,
                show && isCorrect && styles.choiceCorrect,
                show && isSel && !isCorrect && styles.choiceWrong,
              ]}
              onPress={() => onPick(choice)}
            >
              <Text style={styles.choiceText}>{choice}</Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

function Chip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.chipActive]}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  setupContent: { padding: spacing.lg, paddingBottom: 48, gap: 4 },
  playContent: { padding: spacing.lg, paddingBottom: 48 },
  center: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    gap: 12,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerRight: { alignItems: 'flex-end', gap: 4 },
  kicker: { fontFamily: 'BebasNeue_400Regular', fontSize: 28, color: colors.hardwoodSoft },
  progress: { fontFamily: 'DMSans_700Bold', color: colors.chalkMuted },
  endRound: {
    fontFamily: 'DMSans_500Medium',
    color: colors.chalkMuted,
    fontSize: 13,
  },
  setupTitle: {
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 36,
    color: colors.chalk,
    letterSpacing: 1,
    marginTop: 4,
  },
  setupSub: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalkMuted,
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  sectionLabel: {
    fontFamily: 'DMSans_700Bold',
    color: colors.chalk,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.bgElevated,
  },
  chipActive: { backgroundColor: colors.hardwood, borderColor: colors.hardwood },
  chipText: { fontFamily: 'DMSans_500Medium', color: colors.chalkMuted, fontSize: 13 },
  chipTextActive: { color: colors.chalk },
  poolMeta: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalkMuted,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  error: {
    fontFamily: 'DMSans_400Regular',
    color: colors.danger,
    marginBottom: spacing.sm,
  },
  upgradeBtn: {
    backgroundColor: colors.hardwood,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  upgradeText: { fontFamily: 'DMSans_700Bold', color: colors.chalk },
  prompt: {
    fontFamily: 'DMSans_500Medium',
    color: colors.chalk,
    fontSize: 18,
    marginVertical: spacing.md,
  },
  courtWrap: { alignItems: 'center', gap: 10 },
  replayBtn: {
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    minWidth: 120,
  },
  replayText: { fontFamily: 'DMSans_700Bold', color: colors.chalk, fontSize: 13 },
  choices: { marginTop: spacing.lg, gap: 10 },
  choice: {
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  choiceCorrect: { borderColor: colors.success, backgroundColor: '#163528' },
  choiceWrong: { borderColor: colors.danger, backgroundColor: '#3A1E1E' },
  choiceText: { fontFamily: 'DMSans_700Bold', color: colors.chalk, fontSize: 16 },
  muted: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, textAlign: 'center' },
  scoreTitle: { fontFamily: 'BebasNeue_400Regular', fontSize: 36, color: colors.chalk },
  scoreValue: { fontFamily: 'BebasNeue_400Regular', fontSize: 64, color: colors.hardwoodSoft },
  primary: {
    marginTop: 12,
    backgroundColor: colors.hardwood,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryDisabled: { opacity: 0.5 },
  primaryText: { fontFamily: 'DMSans_700Bold', color: colors.chalk },
  secondary: {
    marginTop: 4,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bgCard,
    alignItems: 'center',
  },
  secondaryText: { fontFamily: 'DMSans_700Bold', color: colors.chalk },
});
