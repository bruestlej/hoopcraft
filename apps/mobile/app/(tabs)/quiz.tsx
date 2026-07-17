import React, { useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { getPlayById } from '@hoopcraft/shared';
import { CourtCanvas } from '../../src/components/CourtCanvas';
import { useQuizRound, useSubmitQuiz } from '../../src/lib/api';
import { colors, spacing } from '../../src/theme';

export default function QuizScreen() {
  const { data: questions = [], refetch, isFetching } = useQuizRound(8);
  const submit = useSubmitQuiz();
  const { width } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const question = questions[index];
  const play = question ? getPlayById(question.playId) : undefined;
  const frame = play?.frames[question?.frameIndex ?? 0];
  const courtWidth = Math.min(width - 24, 560);

  const progressLabel = useMemo(
    () => (questions.length ? `${index + 1} / ${questions.length}` : '—'),
    [index, questions.length],
  );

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
        setDone(true);
      } else {
        setIndex((i) => i + 1);
        setSelected(null);
      }
    }, 700);
  }

  function restart() {
    setIndex(0);
    setScore(0);
    setSelected(null);
    setDone(false);
    refetch();
  }

  if (isFetching && !question) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Drawing up the quiz…</Text>
      </View>
    );
  }

  if (done) {
    return (
      <View style={styles.center}>
        <Text style={styles.scoreTitle}>Session complete</Text>
        <Text style={styles.scoreValue}>
          {score}/{questions.length}
        </Text>
        <Text style={styles.muted}>Keep calling actions until the floor feels automatic.</Text>
        <Pressable style={styles.primary} onPress={restart}>
          <Text style={styles.primaryText}>New round</Text>
        </Pressable>
      </View>
    );
  }

  if (!question || !play || !frame) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>No quiz loaded.</Text>
        <Pressable style={styles.primary} onPress={() => refetch()}>
          <Text style={styles.primaryText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.kicker}>CALL IT</Text>
        <Text style={styles.progress}>{progressLabel}</Text>
      </View>
      <Text style={styles.prompt}>{question.prompt}</Text>
      <View style={styles.courtWrap}>
        <CourtCanvas frame={frame} width={courtWidth} replayToken={index} />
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
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, padding: spacing.lg },
  center: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    gap: 12,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  kicker: { fontFamily: 'BebasNeue_400Regular', fontSize: 28, color: colors.hardwoodSoft },
  progress: { fontFamily: 'DMSans_700Bold', color: colors.chalkMuted },
  prompt: {
    fontFamily: 'DMSans_500Medium',
    color: colors.chalk,
    fontSize: 18,
    marginVertical: spacing.md,
  },
  courtWrap: { alignItems: 'center' },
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
  },
  primaryText: { fontFamily: 'DMSans_700Bold', color: colors.chalk },
});
