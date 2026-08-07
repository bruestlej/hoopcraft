import { PLAYS } from './catalog';
import type { Play, PlayFrame } from './types';

/** Launch free set: all intro plays (also seeded in `free_play_ids`). */
export const FREE_PLAY_IDS: readonly string[] = PLAYS.filter((p) => p.difficulty === 'intro').map(
  (p) => p.id,
);

export const FREE_PLAY_ID_SET = new Set(FREE_PLAY_IDS);

export const FREE_QUIZ_MAX_QUESTIONS = 5;
export const FREE_QUIZ_ROUNDS_PER_DAY = 1;

export function isFreePlayId(playId: string): boolean {
  return FREE_PLAY_ID_SET.has(playId);
}

export function freePlays(): Play[] {
  return PLAYS.filter((p) => FREE_PLAY_ID_SET.has(p.id));
}

/**
 * Full play for Pro; locked teaser for free users on Pro-only plays.
 * Keeps setup player markers so the court still shows the look — strips
 * actions so animation / paths stay behind the paywall.
 */
export function presentPlay(play: Play, isPro: boolean): Play & { locked: boolean } {
  if (isPro || isFreePlayId(play.id)) {
    return { ...play, locked: false };
  }
  return {
    ...play,
    locked: true,
    frames: play.frames.slice(0, 1).map((frame: PlayFrame) => ({
      ...frame,
      actions: [],
      caption: undefined,
    })),
    coachingTips: [],
    definition:
      play.definition.length > 140 ? `${play.definition.slice(0, 137)}…` : play.definition,
  };
}
