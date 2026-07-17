import type { Play, QuizQuestion } from './types';
import { PLAYS } from './catalog';

export * from './types';
export * from './catalog';

export function playsByCategory(category: Play['category']): Play[] {
  return PLAYS.filter((p) => p.category === category);
}

export function buildQuizQuestion(play: Play, distractors: Play[]): QuizQuestion {
  const choices = shuffle([
    play.name,
    ...distractors.slice(0, 3).map((d) => d.name),
  ]);
  return {
    playId: play.id,
    prompt: 'Call the action on the floor.',
    correctAnswer: play.name,
    choices,
    frameIndex: 0,
  };
}

export function buildQuizRound(count = 8): QuizQuestion[] {
  const pool = shuffle([...PLAYS]);
  return pool.slice(0, count).map((play) => {
    const distractors = shuffle(PLAYS.filter((p) => p.id !== play.id));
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
