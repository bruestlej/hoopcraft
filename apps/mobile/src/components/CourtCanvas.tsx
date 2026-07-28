import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  G,
  Line,
  Marker,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import type { DiagramAction, PlayFrame, PlayerMarker } from '@hoopcraft/shared';
import { COURT_ASPECT, courtToPx } from '@hoopcraft/shared';
import { colors } from '../theme';

type Props = {
  frame: PlayFrame;
  width: number;
  /** Increment to restart the animation sequence. */
  replayToken?: number;
  /**
   * When false, stay frozen on initial positions until replayToken is bumped
   * (Play/Replay). Defaults to true for spotlight/quiz.
   */
  autoPlay?: boolean;
  /** When true, restart the animation after it finishes (with a short pause). */
  loop?: boolean;
  /**
   * full = leave every stroke on the board (whiteboard).
   * current = only the active action wave stays visible.
   */
  pathDisplay?: 'full' | 'current';
};

type Pt = { x: number; y: number };

const ACTION_MS = 900;
const GAP_MS = 120;
const SETTLE_MS = 200;
const LOOP_GAP_MS = 900;
const INSET = 0.07;

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function dist(a: Pt, b: Pt) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function pathLength(d: string, fallback: number): number {
  const nums = d.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
  if (nums.length < 4) return fallback;
  let length = 0;
  let prev: Pt | null = null;
  for (let i = 0; i + 1 < nums.length; i += 2) {
    const pt = { x: nums[i], y: nums[i + 1] };
    if (prev) length += dist(prev, pt);
    prev = pt;
  }
  return Math.max(length, fallback);
}

function squigglePath(start: Pt, end: Pt): string {
  const steps = 8;
  let d = `M ${start.x} ${start.y}`;
  for (let i = 1; i <= steps; i += 1) {
    const t = i / steps;
    const x = lerp(start.x, end.x, t);
    const y = lerp(start.y, end.y, t);
    const offset = (i % 2 === 0 ? 1 : -1) * 8;
    const nx = -(end.y - start.y);
    const ny = end.x - start.x;
    const len = Math.hypot(nx, ny) || 1;
    d += ` L ${x + (nx / len) * offset} ${y + (ny / len) * offset}`;
  }
  d += ` L ${end.x} ${end.y}`;
  return d;
}

/** Smooth rounded path through waypoints. */
function arcPath(points: Pt[]): string {
  if (points.length < 2) return '';
  if (points.length === 2) {
    const [a, b] = points;
    const cx = (a.x + b.x) / 2 - (b.y - a.y) * 0.25;
    const cy = (a.y + b.y) / 2 + (b.x - a.x) * 0.25;
    return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
  }
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const curr = points[i];
    const next = points[i + 1];
    const midX = (curr.x + next.x) / 2;
    const midY = (curr.y + next.y) / 2;
    d += ` Q ${curr.x} ${curr.y} ${midX} ${midY}`;
  }
  const last = points[points.length - 1];
  const prev = points[points.length - 2];
  d += ` Q ${prev.x} ${prev.y} ${last.x} ${last.y}`;
  return d;
}

function sampleArc(points: Pt[], t: number): Pt {
  if (points.length === 0) return { x: 0, y: 0 };
  if (points.length === 1 || t <= 0) return points[0];
  if (t >= 1) return points[points.length - 1];

  const segs = points.length - 1;
  const lengths: number[] = [];
  let total = 0;
  for (let i = 0; i < segs; i += 1) {
    const len = dist(points[i], points[i + 1]);
    lengths.push(len);
    total += len;
  }
  let remaining = t * total;
  for (let i = 0; i < segs; i += 1) {
    const len = lengths[i] || 1;
    if (remaining <= len) {
      const local = remaining / len;
      return {
        x: lerp(points[i].x, points[i + 1].x, local),
        y: lerp(points[i].y, points[i + 1].y, local),
      };
    }
    remaining -= len;
  }
  return points[points.length - 1];
}

function actionPoints(
  action: DiagramAction,
  start: Pt,
  end: Pt,
  width: number,
  height: number,
): Pt[] {
  const vias = (action.via ?? []).map((p) => courtToPx(p, width, height, INSET));
  return [start, ...vias, end];
}

function resolvePathStyle(action: DiagramAction): 'squiggle' | 'line' | 'arc' {
  if (action.style) return action.style;
  if (action.via?.length) return 'arc';
  return action.kind === 'dribble' ? 'squiggle' : 'line';
}

function buildActionPath(
  action: DiagramAction,
  start: Pt,
  end: Pt,
  width: number,
  height: number,
): string {
  const style = resolvePathStyle(action);
  const points = actionPoints(action, start, end, width, height);
  if (style === 'squiggle') return squigglePath(start, end);
  if (style === 'arc') return arcPath(points);
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
}

function resolveEnd(
  action: DiagramAction,
  from: PlayerMarker,
  players: PlayerMarker[],
  width: number,
  height: number,
): Pt {
  if (action.to) return courtToPx(action.to, width, height, INSET);
  if (action.toPlayer != null) {
    const target = players.find((p) => p.id === action.toPlayer && !p.isDefense);
    if (target) return courtToPx(target, width, height, INSET);
  }
  return courtToPx({ x: from.x + 10, y: from.y - 12 }, width, height, INSET);
}

function buildTimeline(actions: DiagramAction[]): { startMs: number; endMs: number }[] {
  const windows: { startMs: number; endMs: number }[] = [];
  let time = SETTLE_MS;

  for (let i = 0; i < actions.length; i += 1) {
    const action = actions[i];
    const duration = action.durationMs ?? ACTION_MS;
    let startMs = action.parallel && i > 0 ? windows[i - 1].startMs : time;

    // Attach screens to that player's approach move so Current action shows the
    // screen mark while they set (Cyclone-style), without catalog parallel flags.
    if (action.kind === 'screen') {
      for (let j = i - 1; j >= 0; j -= 1) {
        const prev = actions[j];
        if (
          (prev.kind === 'move' || prev.kind === 'dribble') &&
          prev.fromPlayer === action.fromPlayer
        ) {
          startMs = windows[j].startMs;
          break;
        }
      }
    }

    const endMs = startMs + duration;
    windows.push({ startMs, endMs });

    const nextIsParallel = Boolean(actions[i + 1]?.parallel);
    if (!nextIsParallel) {
      let groupStart = i;
      while (groupStart > 0 && actions[groupStart]?.parallel) groupStart -= 1;
      // Include auto-attached screens in the approach group when closing timing.
      if (action.kind === 'screen') {
        for (let j = i - 1; j >= 0; j -= 1) {
          const prev = actions[j];
          if (
            (prev.kind === 'move' || prev.kind === 'dribble') &&
            prev.fromPlayer === action.fromPlayer
          ) {
            groupStart = Math.min(groupStart, j);
            break;
          }
        }
      }
      let maxEnd = 0;
      for (let j = groupStart; j <= i; j += 1) maxEnd = Math.max(maxEnd, windows[j].endMs);
      time = maxEnd + GAP_MS;
    }
  }

  return windows;
}

function totalDuration(actions: DiagramAction[]) {
  if (actions.length <= 0) return SETTLE_MS + 400;
  const windows = buildTimeline(actions);
  return windows[windows.length - 1].endMs + 200;
}

/** Visible wave = actions that share the latest startMs that has begun. */
function isCurrentWaveAction(
  actionIndex: number,
  elapsedMs: number,
  timeline: { startMs: number; endMs: number }[],
): boolean {
  const window = timeline[actionIndex];
  if (!window || elapsedMs < window.startMs) return false;

  let currentStart = -1;
  for (const w of timeline) {
    if (elapsedMs >= w.startMs) currentStart = Math.max(currentStart, w.startMs);
  }
  return currentStart >= 0 && window.startMs === currentStart;
}

export function CourtCanvas({
  frame,
  width,
  replayToken = 0,
  autoPlay = true,
  loop = false,
  pathDisplay = 'full',
}: Props) {
  const height = width * COURT_ASPECT;
  const [elapsedMs, setElapsedMs] = useState(0);
  const timeline = buildTimeline(frame.actions);
  const totalMs = totalDuration(frame.actions);

  useEffect(() => {
    setElapsedMs(0);
    if (!autoPlay && replayToken === 0) return;

    let raf = 0;
    let started = performance.now();
    const tick = (now: number) => {
      let elapsed = now - started;
      if (loop && totalMs > 0 && elapsed >= totalMs + LOOP_GAP_MS) {
        started = now;
        elapsed = 0;
      }
      const next = Math.min(totalMs, elapsed);
      setElapsedMs(next);
      if (loop || next < totalMs) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [frame, width, replayToken, totalMs, autoPlay, loop]);

  function actionProgress(index: number) {
    const window = timeline[index];
    if (!window) return 0;
    const { startMs, endMs } = window;
    if (elapsedMs <= startMs) return 0;
    if (elapsedMs >= endMs) return 1;
    return easeInOut((elapsedMs - startMs) / (endMs - startMs));
  }

  function strokeVisible(index: number) {
    const progress = actionProgress(index);
    if (progress <= 0) return false;
    if (pathDisplay === 'full') return true;

    const action = frame.actions[index];
    // Screens stay once set (Cyclone-style) until that player leaves the spot.
    if (action?.kind === 'screen') {
      for (let i = index + 1; i < frame.actions.length; i += 1) {
        const later = frame.actions[i];
        if (
          (later.kind === 'move' || later.kind === 'dribble') &&
          later.fromPlayer === action.fromPlayer &&
          actionProgress(i) > 0
        ) {
          return false;
        }
      }
      return true;
    }

    return isCurrentWaveAction(index, elapsedMs, timeline);
  }

  function playerPos(player: PlayerMarker): Pt {
    const base = courtToPx(player, width, height, INSET);
    const segments = frame.actions
      .map((action, index) => ({ action, index }))
      .filter(
        ({ action }) =>
          (action.kind === 'move' || action.kind === 'dribble') && action.fromPlayer === player.id,
      );

    if (!segments.length) return base;

    let current = base;
    for (const { action, index } of segments) {
      const end = resolveEnd(action, player, frame.players, width, height);
      const t = actionProgress(index);
      if (t <= 0) return current;
      if (t < 1) {
        const points = actionPoints(action, current, end, width, height);
        const style = resolvePathStyle(action);
        if (style === 'arc' || (action.via?.length ?? 0) > 0) {
          return sampleArc(points, t);
        }
        return {
          x: lerp(current.x, end.x, t),
          y: lerp(current.y, end.y, t),
        };
      }
      current = end;
    }
    return current;
  }

  /** Who has the ball right now (null while a pass is in flight). */
  function ballHolderId(): number | null {
    let holder: number | null = frame.players.find((p) => p.hasBall && !p.isDefense)?.id ?? null;
    for (let i = 0; i < frame.actions.length; i += 1) {
      const action = frame.actions[i];
      if (action.kind !== 'pass' || action.toPlayer == null) continue;
      const t = actionProgress(i);
      if (t <= 0) continue;
      if (t < 1) {
        holder = null; // in flight
      } else {
        holder = action.toPlayer;
      }
    }
    return holder;
  }

  const holderId = ballHolderId();
  const tokenScale = Math.max(0.95, Math.min(1.4, width / 480));
  const offense = frame.players.filter((p) => !p.isDefense);
  const defense = frame.players.filter((p) => p.isDefense);

  return (
    <View style={[styles.wrap, { width, height }]}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Defs>
          <Marker id="arrowHead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <Polygon points="0 0, 7 3, 0 6" fill={colors.chalk} />
          </Marker>
          <Marker id="arrowDribble" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <Polygon points="0 0, 7 3, 0 6" fill={colors.hardwoodSoft} />
          </Marker>
        </Defs>

        <CourtLines width={width} height={height} />

        {frame.actions.map((action, i) => {
          const passer = frame.players.find((p) => p.id === action.fromPlayer);
          const receiver =
            action.toPlayer != null ? frame.players.find((p) => p.id === action.toPlayer) : undefined;
          return (
            <ActionStroke
              key={`${action.kind}-${action.fromPlayer}-${i}-${replayToken}`}
              action={action}
              actionIndex={i}
              players={frame.players}
              actions={frame.actions}
              width={width}
              height={height}
              progress={actionProgress(i)}
              visible={strokeVisible(i)}
              fromPos={action.kind === 'pass' && passer ? playerPos(passer) : undefined}
              toPos={action.kind === 'pass' && receiver ? playerPos(receiver) : undefined}
            />
          );
        })}

        {defense.map((p) => (
          <PlayerToken key={`d-${p.id}`} player={p} pos={playerPos(p)} scale={tokenScale} hasBall={false} />
        ))}
        {offense.map((p) => (
          <PlayerToken
            key={`o-${p.id}`}
            player={p}
            pos={playerPos(p)}
            scale={tokenScale}
            hasBall={holderId === p.id}
          />
        ))}
      </Svg>
    </View>
  );
}

function CourtLines({ width, height }: { width: number; height: number }) {
  const insetX = width * INSET;
  const insetY = height * INSET;
  const left = insetX;
  const right = width - insetX;
  const top = insetY;
  const bottom = height - insetY;
  const courtW = right - left;
  const courtH = bottom - top;
  const midX = (left + right) / 2;

  // NBA half-court proportions (50ft × 47ft)
  const rimY = top + courtH * (5.25 / 47);
  const paintW = courtW * (16 / 50);
  const paintH = courtH * (19 / 47);
  const paintLeft = midX - paintW / 2;
  const ftY = top + paintH;
  const cornerInset = courtW * (3 / 50);
  const threeLeft = left + cornerInset;
  const threeRight = right - cornerInset;
  const threeR = courtW * (23.75 / 50);
  const arcMeetOffset = Math.sqrt(Math.max(threeR * threeR - (midX - threeLeft) ** 2, 0));
  const threeStraightEndY = rimY + arcMeetOffset;

  return (
    <G>
      <Rect x={0} y={0} width={width} height={height} fill={colors.lane} rx={16} />
      <Rect
        x={left}
        y={top}
        width={courtW}
        height={courtH}
        stroke={colors.line}
        strokeWidth={2.5}
        fill="rgba(15,26,20,0.12)"
      />
      <Rect
        x={paintLeft}
        y={top}
        width={paintW}
        height={paintH}
        stroke={colors.line}
        strokeWidth={2}
        fill="rgba(15,26,20,0.2)"
      />
      <Path
        d={`M ${paintLeft} ${ftY} A ${paintW / 2} ${paintW / 2} 0 0 0 ${paintLeft + paintW} ${ftY}`}
        stroke={colors.line}
        strokeWidth={2}
        fill="none"
      />
      <Circle
        cx={midX}
        cy={rimY}
        r={Math.max(9, courtW * 0.022)}
        stroke={colors.hardwoodSoft}
        strokeWidth={3}
        fill="none"
      />
      <Line
        x1={midX - courtW * 0.045}
        y1={rimY - courtH * 0.045}
        x2={midX + courtW * 0.045}
        y2={rimY - courtH * 0.045}
        stroke={colors.chalk}
        strokeWidth={3}
      />
      <Path
        d={`M ${threeLeft} ${top}
            L ${threeLeft} ${threeStraightEndY}
            A ${threeR} ${threeR} 0 0 0 ${threeRight} ${threeStraightEndY}
            L ${threeRight} ${top}`}
        stroke={colors.line}
        strokeWidth={2.5}
        fill="none"
        opacity={0.95}
      />
      <Line x1={left} y1={bottom} x2={right} y2={bottom} stroke={colors.line} strokeWidth={2.5} />
    </G>
  );
}

function PlayerToken({
  player,
  pos,
  scale,
  hasBall,
}: {
  player: PlayerMarker;
  pos: Pt;
  scale: number;
  hasBall: boolean;
}) {
  const r = (player.isDefense ? 13 : 15) * scale;
  const fill = player.isDefense ? colors.defense : hasBall ? colors.hardwood : colors.chalk;
  const label = player.isDefense ? `x${player.id % 10}` : String(player.id);

  return (
    <G>
      <Circle cx={pos.x} cy={pos.y} r={r} fill={fill} stroke={colors.bg} strokeWidth={2} />
      <SvgText
        x={pos.x}
        y={pos.y + 4 * scale}
        fill={hasBall || player.isDefense ? colors.chalk : colors.bg}
        fontSize={11 * scale}
        fontWeight="700"
        textAnchor="middle"
      >
        {label}
      </SvgText>
      {hasBall ? (
        <Circle
          cx={pos.x + 12 * scale}
          cy={pos.y - 12 * scale}
          r={5 * scale}
          fill={colors.hardwoodSoft}
          stroke={colors.chalk}
          strokeWidth={1}
        />
      ) : null}
    </G>
  );
}

function ActionStroke({
  action,
  actionIndex,
  players,
  actions,
  width,
  height,
  progress,
  visible,
  fromPos,
  toPos,
}: {
  action: DiagramAction;
  actionIndex: number;
  players: PlayerMarker[];
  actions: DiagramAction[];
  width: number;
  height: number;
  progress: number;
  visible: boolean;
  fromPos?: Pt;
  toPos?: Pt;
}) {
  const from = players.find((p) => p.id === action.fromPlayer);
  if (!from || !visible) return null;

  let start = fromPos ?? courtToPx(from, width, height, INSET);
  if (!fromPos) {
    for (let i = 0; i < actionIndex; i += 1) {
      const prev = actions[i];
      if ((prev.kind === 'move' || prev.kind === 'dribble') && prev.fromPlayer === action.fromPlayer) {
        start = resolveEnd(prev, from, players, width, height);
      }
    }
  }
  const end = toPos ?? resolveEnd(action, from, players, width, height);

  if (action.kind === 'pass') {
    const ball = {
      x: lerp(start.x, end.x, progress),
      y: lerp(start.y, end.y, progress),
    };
    const inFlight = progress > 0 && progress < 1;
    return (
      <G opacity={progress > 0 ? 1 : 0}>
        <Line
          x1={start.x}
          y1={start.y}
          x2={end.x}
          y2={end.y}
          stroke={colors.chalkMuted}
          strokeWidth={1.5}
          strokeDasharray="4 4"
          opacity={0.45}
        />
        {inFlight ? (
          <Circle
            cx={ball.x}
            cy={ball.y}
            r={6}
            fill={colors.hardwoodSoft}
            stroke={colors.chalk}
            strokeWidth={1}
          />
        ) : null}
      </G>
    );
  }

  if (action.kind === 'screen') {
    const sideline = action.screenAlign === 'sideline';
    return (
      <G opacity={0.25 + progress * 0.75}>
        <Line x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke={colors.chalkMuted} strokeWidth={2} />
        <Line
          x1={sideline ? end.x : end.x - 12}
          y1={sideline ? end.y - 12 : end.y}
          x2={sideline ? end.x : end.x + 12}
          y2={sideline ? end.y + 12 : end.y}
          stroke={colors.chalk}
          strokeWidth={5}
          strokeLinecap="square"
        />
      </G>
    );
  }

  const isDefenseMove = Boolean(from.isDefense);
  const style = resolvePathStyle(action);
  const d = buildActionPath(action, start, end, width, height);
  const length = pathLength(d, Math.max(dist(start, end), 1));
  const stroke = isDefenseMove
    ? colors.defense
    : style === 'squiggle'
      ? colors.hardwoodSoft
      : colors.chalk;
  const markerId = style === 'squiggle' ? 'url(#arrowDribble)' : 'url(#arrowHead)';
  const showArrow = action.showArrow !== false;

  return (
    <Path
      d={d}
      stroke={stroke}
      strokeWidth={style === 'arc' ? 3 : action.kind === 'dribble' ? 2.8 : 2.4}
      fill="none"
      strokeDasharray={`${length}`}
      strokeDashoffset={length * (1 - progress)}
      strokeLinecap="round"
      strokeLinejoin="round"
      markerEnd={progress > 0.85 && !isDefenseMove && showArrow ? markerId : undefined}
      opacity={progress > 0 ? 1 : 0}
    />
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    alignSelf: 'center',
  },
});
