import type { Difficulty, Play, PlayCategory, QuizQuestion } from './types';
import { PLAYS } from './catalog';

export * from './types';
export * from './catalog';
export * from './entitlements';

export function playsByCategory(category: Play['category']): Play[] {
  return PLAYS.filter((p) => p.category === category);
}

export type QuizRoundOptions = {
  count?: number;
  /** Empty / omitted = all categories. */
  categories?: PlayCategory[];
  /** Omitted or 'all' = any difficulty. */
  difficulty?: Difficulty | 'all';
  /** When set, only these play IDs are eligible. */
  playIds?: string[];
};

export function filterQuizPool(options: QuizRoundOptions = {}): Play[] {
  const categories = options.categories?.length ? new Set(options.categories) : null;
  const difficulty = options.difficulty && options.difficulty !== 'all' ? options.difficulty : null;
  const playIds = options.playIds?.length ? new Set(options.playIds) : null;
  return PLAYS.filter((p) => {
    if (playIds && !playIds.has(p.id)) return false;
    if (categories && !categories.has(p.category)) return false;
    if (difficulty && p.difficulty !== difficulty) return false;
    return true;
  });
}

export function buildQuizQuestion(play: Play, distractors: Play[]): QuizQuestion {
  const choices = shuffle([
    play.name,
    ...distractors.slice(0, 3).map((d) => d.name),
  ]);
  const frameIndex =
    play.frames.length > 1 ? Math.floor(Math.random() * play.frames.length) : 0;
  return {
    playId: play.id,
    prompt: 'Call the action on the floor.',
    correctAnswer: play.name,
    choices,
    frameIndex,
  };
}

export function buildQuizRound(countOrOptions: number | QuizRoundOptions = 8): QuizQuestion[] {
  const options: QuizRoundOptions =
    typeof countOrOptions === 'number' ? { count: countOrOptions } : countOrOptions;
  const requested = Math.max(1, Math.min(20, options.count ?? 8));
  const pool = filterQuizPool(options);
  if (!pool.length) return [];

  const roundSize = Math.min(requested, pool.length);
  const selected = shuffle([...pool]).slice(0, roundSize);

  return selected.map((play) => {
    const samePool = shuffle(pool.filter((p) => p.id !== play.id));
    let distractors = samePool.slice(0, 3);
    if (distractors.length < 3) {
      const filler = shuffle(PLAYS.filter((p) => p.id !== play.id && !distractors.some((d) => d.id === p.id)));
      distractors = [...distractors, ...filler].slice(0, 3);
    }
    return buildQuizQuestion(play, distractors);
  });
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Map normalized court coords (0–100) into the playable inset (keeps corners usable). */
export function courtToPx(
  point: { x: number; y: number },
  width: number,
  height: number,
  insetRatio = 0.07,
): { x: number; y: number } {
  const mx = width * insetRatio;
  const my = height * insetRatio;
  return {
    x: mx + (point.x / 100) * (width - 2 * mx),
    y: my + (point.y / 100) * (height - 2 * my),
  };
}

/** Half-court aspect: NBA ~50ft wide × 47ft deep. */
export const COURT_ASPECT = 47 / 50;
