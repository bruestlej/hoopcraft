export type PlayCategory =
  | 'cut'
  | 'screen'
  | 'ball_screen'
  | 'handoff'
  | 'set'
  | 'spacing'
  | 'post';

export type Difficulty = 'intro' | 'intermediate' | 'advanced';

export type ActionKind = 'move' | 'dribble' | 'pass' | 'screen';

export interface CourtPoint {
  x: number; // 0–100 left→right
  y: number; // 0–100 baseline→halfcourt
}

export interface PlayerMarker {
  id: number;
  x: number;
  y: number;
  hasBall?: boolean;
  isDefense?: boolean;
}

export interface DiagramAction {
  kind: ActionKind;
  fromPlayer: number;
  to?: CourtPoint;
  toPlayer?: number;
  forPlayer?: number;
  /** Optional waypoints for curved / multi-point paths. */
  via?: CourtPoint[];
  /** Visual path style. Defaults: dribble→squiggle, move→line. */
  style?: 'squiggle' | 'line' | 'arc';
  /**
   * Screen bar orientation on the diagram.
   * - baseline: parallel to half-court / baseline (horizontal)
   * - sideline: parallel to left/right sidelines (vertical)
   */
  screenAlign?: 'baseline' | 'sideline';
  /** When false, omit the path arrowhead (useful for multi-segment paths). Defaults to true. */
  showArrow?: boolean;
  /** Override animation length in ms for this action. */
  durationMs?: number;
  /** When true, this action starts at the same time as the previous one. */
  parallel?: boolean;
}

export interface PlayFrame {
  index: number;
  label?: string;
  players: PlayerMarker[];
  actions: DiagramAction[];
  caption?: string;
}

export interface Play {
  id: string;
  slug: string;
  index: number;
  name: string;
  aliases: string[];
  category: PlayCategory;
  difficulty: Difficulty;
  definition: string;
  coachingTips: string[];
  tags: string[];
  frames: PlayFrame[];
}

export interface UserProgress {
  playId: string;
  mastery: number; // 0–100
  views: number;
  quizCorrect: number;
  quizAttempts: number;
  lastStudiedAt: string | null;
}

export interface QuizQuestion {
  playId: string;
  prompt: string;
  correctAnswer: string;
  choices: string[];
  frameIndex: number;
}

export const CATEGORY_LABELS: Record<PlayCategory, string> = {
  cut: 'Cuts',
  screen: 'Screens',
  ball_screen: 'Ball Screens',
  handoff: 'Handoffs',
  set: 'Named Sets',
  spacing: 'Spacing',
  post: 'Post Action',
};
