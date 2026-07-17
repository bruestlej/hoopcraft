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

export async function loadLocalProgress(): Promise<LocalProgress[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as LocalProgress[];
  } catch {
    return [];
  }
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
