import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Difficulty, PlayCategory } from '@hoopcraft/shared';

const KEY = 'hoopcraft.quizSetup';

export type QuizSetup = {
  /** Empty = all categories. */
  categories: PlayCategory[];
  difficulty: Difficulty | 'all';
  count: 5 | 8 | 12;
};

export const DEFAULT_QUIZ_SETUP: QuizSetup = {
  categories: [],
  difficulty: 'all',
  count: 8,
};

export async function loadQuizSetup(): Promise<QuizSetup> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return DEFAULT_QUIZ_SETUP;
  try {
    const parsed = JSON.parse(raw) as Partial<QuizSetup>;
    const count = parsed.count === 5 || parsed.count === 12 ? parsed.count : 8;
    const difficulty =
      parsed.difficulty === 'intro' ||
      parsed.difficulty === 'intermediate' ||
      parsed.difficulty === 'advanced'
        ? parsed.difficulty
        : 'all';
    const categories = Array.isArray(parsed.categories)
      ? (parsed.categories.filter(Boolean) as PlayCategory[])
      : [];
    return { categories, difficulty, count };
  } catch {
    return DEFAULT_QUIZ_SETUP;
  }
}

export async function saveQuizSetup(setup: QuizSetup): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(setup));
}
