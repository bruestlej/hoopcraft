import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'hoopcraft.localProgress';

export type LocalProgress = {
  playId: string;
  mastery: number;
  views: number;
  quizCorrect: number;
  quizAttempts: number;
  lastStudiedAt: string | null;
};

/** Normalized progress row used by Progress UI + sync. */
export type ProgressRow = {
  play_id: string;
  mastery: number;
  views: number;
  quiz_correct: number;
  quiz_attempts: number;
  last_studied_at?: string | null;
};

export async function loadLocalProgress(): Promise<LocalProgress[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as LocalProgress[];
  } catch {
    return [];
  }
}

export async function saveLocalProgress(items: LocalProgress[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(items));
}

export async function upsertLocalProgress(
  playId: string,
  patch: Partial<LocalProgress>,
): Promise<LocalProgress[]> {
  const items = await loadLocalProgress();
  const idx = items.findIndex((i) => i.playId === playId);
  const base: LocalProgress =
    idx >= 0
      ? items[idx]
      : {
          playId,
          mastery: 0,
          views: 0,
          quizCorrect: 0,
          quizAttempts: 0,
          lastStudiedAt: null,
        };
  const next = { ...base, ...patch, playId, lastStudiedAt: new Date().toISOString() };
  if (idx >= 0) items[idx] = next;
  else items.push(next);
  await AsyncStorage.setItem(KEY, JSON.stringify(items));
  return items;
}

export async function clearLocalProgress(): Promise<void> {
  await AsyncStorage.removeItem(KEY);
}

function masteryFromQuiz(quizCorrect: number, quizAttempts: number): number {
  if (quizAttempts <= 0) return 0;
  return Math.min(100, Math.round((quizCorrect / quizAttempts) * 100));
}

function mergeQuiz(
  aCorrect: number,
  aAttempts: number,
  bCorrect: number,
  bAttempts: number,
): { quiz_correct: number; quiz_attempts: number; mastery: number } {
  // Prefer the richer attempt history; if tied, keep higher correct count.
  let quiz_attempts = aAttempts;
  let quiz_correct = aCorrect;
  if (bAttempts > aAttempts || (bAttempts === aAttempts && bCorrect > aCorrect)) {
    quiz_attempts = bAttempts;
    quiz_correct = bCorrect;
  }
  quiz_correct = Math.min(quiz_correct, quiz_attempts);
  return {
    quiz_correct,
    quiz_attempts,
    mastery: masteryFromQuiz(quiz_correct, quiz_attempts),
  };
}

export function localToRow(i: LocalProgress): ProgressRow {
  return {
    play_id: i.playId,
    mastery: i.mastery,
    views: i.views,
    quiz_correct: i.quizCorrect,
    quiz_attempts: i.quizAttempts,
    last_studied_at: i.lastStudiedAt,
  };
}

export function rowToLocal(i: ProgressRow): LocalProgress {
  return {
    playId: i.play_id,
    mastery: i.mastery,
    views: i.views,
    quizCorrect: i.quiz_correct,
    quizAttempts: i.quiz_attempts,
    lastStudiedAt: i.last_studied_at ?? null,
  };
}

/** Union local + remote; take max views and the richer quiz history per play. */
export function mergeProgressRows(a: ProgressRow[], b: ProgressRow[]): ProgressRow[] {
  const map = new Map<string, ProgressRow>();
  for (const row of [...a, ...b]) {
    const id = String(row.play_id);
    const prev = map.get(id);
    if (!prev) {
      map.set(id, {
        play_id: id,
        mastery: row.mastery ?? 0,
        views: row.views ?? 0,
        quiz_correct: row.quiz_correct ?? 0,
        quiz_attempts: row.quiz_attempts ?? 0,
        last_studied_at: row.last_studied_at ?? null,
      });
      continue;
    }
    const quiz = mergeQuiz(
      prev.quiz_correct,
      prev.quiz_attempts,
      row.quiz_correct ?? 0,
      row.quiz_attempts ?? 0,
    );
    const prevAt = prev.last_studied_at ? Date.parse(prev.last_studied_at) : 0;
    const nextAt = row.last_studied_at ? Date.parse(row.last_studied_at) : 0;
    map.set(id, {
      play_id: id,
      views: Math.max(prev.views ?? 0, row.views ?? 0),
      ...quiz,
      // If no quiz attempts, keep the higher stored mastery (view-only progress).
      mastery:
        quiz.quiz_attempts > 0 ? quiz.mastery : Math.max(prev.mastery ?? 0, row.mastery ?? 0),
      last_studied_at:
        nextAt >= prevAt ? (row.last_studied_at ?? prev.last_studied_at ?? null) : prev.last_studied_at,
    });
  }
  return [...map.values()];
}

export function progressNeedsSync(local: ProgressRow[], remote: ProgressRow[]): boolean {
  const remoteMap = new Map(remote.map((r) => [String(r.play_id), r]));
  for (const row of local) {
    const other = remoteMap.get(String(row.play_id));
    if (!other) return true;
    if ((row.views ?? 0) > (other.views ?? 0)) return true;
    if ((row.quiz_attempts ?? 0) > (other.quiz_attempts ?? 0)) return true;
    if (
      (row.quiz_attempts ?? 0) === (other.quiz_attempts ?? 0) &&
      (row.quiz_correct ?? 0) > (other.quiz_correct ?? 0)
    ) {
      return true;
    }
  }
  return false;
}
