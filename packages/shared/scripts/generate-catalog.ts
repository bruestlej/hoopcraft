/**
 * Generates the full HoopCraft play catalog (108 actions) with
 * interactive half-court frame data for the animated court.
 */
import { writeFileSync } from 'fs';
import { join } from 'path';
import type { Difficulty, Play, PlayCategory, PlayFrame, PlayerMarker } from '../src/types';

type Seed = {
  index: number;
  name: string;
  aliases?: string[];
  category: PlayCategory;
  difficulty: Difficulty;
  definition: string;
  tips?: string[];
  tags?: string[];
  template: TemplateKind;
};

type TemplateKind =
  | 'backCut'
  | 'bulldog'
  | 'bump'
  | 'carolina'
  | 'celtic'
  | 'chicago'
  | 'chin'
  | 'chop'
  | 'clear'
  | 'crossScreen'
  | 'cyclone'
  | 'diamond'
  | 'dive'
  | 'doubleDrag'
  | 'doubleScreen'
  | 'downScreen'
  | 'drag'
  | 'dho'
  | 'dribblePush'
  | 'drift'
  | 'duckIn'
  | 'elevate'
  | 'elevator'
  | 'fade'
  | 'fillCut'
  | 'flare'
  | 'flash'
  | 'flat'
  | 'flex'
  | 'flip'
  | 'flipBallScreen'
  | 'flood'
  | 'floppy'
  | 'gaggle'
  | 'gagglePost'
  | 'hammer'
  | 'hawk'
  | 'hiLo'
  | 'hook'
  | 'hookDouble'
  | 'hoosier'
  | 'iso'
  | 'jayhawk'
  | 'jazz'
  | 'lob'
  | 'lobo'
  | 'logoPnr'
  | 'loop'
  | 'miami'
  | 'moon'
  | 'orlando'
  | 'phoenix'
  | 'pickRoll'
  | 'pickPop'
  | 'pinchPost'
  | 'pistol'
  | 'piston'
  | 'pitch'
  | 'point'
  | 'postCutting'
  | 'power'
  | 'powerRam'
  | 'ram'
  | 'ramDouble'
  | 'reScreen'
  | 'reverseSeal'
  | 'rip'
  | 'ripDouble'
  | 'rocket'
  | 'rollReplace'
  | 'rollShortRoll'
  | 'rub'
  | 'rubDouble'
  | 'runner'
  | 'scissor'
  | 'shallowCut'
  | 'shortRoll'
  | 'shuffleBadger'
  | 'slash'
  | 'slice'
  | 'slide'
  | 'slip'
  | 'slotScreen'
  | 'snap'
  | 'stack'
  | 'stagger'
  | 'staggerScreen'
  | 'staggerWheel'
  | 'stepUp'
  | 'sts'
  | 'tandemDouble'
  | 'tandemSingle'
  | 'throwBack'
  | 'thunder'
  | 'tops'
  | 'twirl'
  | 'twist'
  | 'twoManAction'
  | 'spain'
  | 'ucla'
  | 'valpo'
  | 'veer'
  | 'weave'
  | 'wheel'
  | 'widePinDown'
  | 'wingExchange'
  | 'xCut'
  | 'zaga'
  | 'zipper'
  | 'genericCut'
  | 'genericScreen'
  | 'genericBallScreen'
  | 'genericSet'
  | 'genericPost'
  | 'genericHandoff'
  | 'genericSpacing';

const P = (id: number, x: number, y: number, hasBall = false, isDefense = false): PlayerMarker => ({
  id,
  x,
  y,
  hasBall,
  isDefense,
});

function templates(kind: TemplateKind, name: string): PlayFrame[] {
  switch (kind) {
    case 'backCut':
      return [
        {
          index: 0,
          label: 'Setup',
          // Deep left corner 3 (outside the arc, near baseline + sideline)
          players: [P(1, 3, 7, false), P(11, 18, 18, false, true)],
          actions: [],
          caption: 'Left corner — denied. Prepare the V-cut.',
        },
        {
          index: 1,
          label: 'V-cut → back cut',
          players: [P(1, 3, 7, false), P(11, 18, 18, false, true)],
          actions: [
            // 1) Short V-cut toward the wing
            { kind: 'move', fromPlayer: 1, to: { x: 8, y: 28 } },
            // 2) Defender follows the V-cut
            { kind: 'move', fromPlayer: 11, to: { x: 18, y: 26 } },
            // 3) Back cut behind the defense to the rim
            { kind: 'move', fromPlayer: 1, to: { x: 48, y: 11 } },
          ],
          caption: 'V-cut to the wing, wait for the follow, then cut behind to the rim.',
        },
      ];
    case 'bulldog':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 30, 64, true), // left slot with the ball
            P(2, 93, 42), // right wing
            P(3, 8, 44), // left wing
            P(4, 70, 64), // right slot
            P(5, 38, 16), // left block
          ],
          actions: [],
          caption: '1 in the left slot — 4 and 2 ready to screen.',
        },
        {
          index: 1,
          label: 'Bulldog',
          players: [
            P(1, 30, 64, true),
            P(2, 93, 42),
            P(3, 8, 44),
            P(4, 70, 64),
            P(5, 38, 16),
          ],
          actions: [
            // 4 & 2 set screens at the same time (right of 1 and right of 5)
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              showArrow: false,
              via: [{ x: 52, y: 68 }],
              to: { x: 38, y: 64 },
            },
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              showArrow: false,
              via: [{ x: 72, y: 28 }],
              to: { x: 48, y: 16 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 38, y: 64 },
              screenAlign: 'sideline',
            },
            {
              kind: 'screen',
              fromPlayer: 2,
              forPlayer: 5,
              to: { x: 48, y: 16 },
              screenAlign: 'sideline',
              parallel: true,
            },
            // 1 curves below 4's screen to the right slot
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [
                { x: 40, y: 74 },
                { x: 52, y: 72 },
                { x: 62, y: 68 },
              ],
              to: { x: 70, y: 64 },
            },
            // 5 cuts below 2's screen to the right block
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              parallel: true,
              via: [
                { x: 48, y: 26 },
                { x: 56, y: 22 },
              ],
              to: { x: 62, y: 16 },
            },
          ],
          caption: '4 screens for 1 as 2 screens for 5 — both attack off the screens together.',
        },
      ];
    case 'bump':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 70, 64), // right slot
            P(2, 93, 42), // right wing
            P(3, 8, 44, true), // left wing with the ball
            P(4, 96, 8), // right corner
            P(5, 62, 16), // right block — will down screen in the right mid post
          ],
          actions: [],
          caption: '3 holds on the left wing — 2 ready to come off the bump.',
        },
        {
          index: 1,
          label: 'Bump',
          players: [
            P(1, 70, 64),
            P(2, 93, 42),
            P(3, 8, 44, true),
            P(4, 96, 8),
            P(5, 62, 16),
          ],
          actions: [
            // 5 steps up from the right block into a down screen in the right mid post
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              showArrow: false,
              via: [{ x: 66, y: 22 }],
              to: { x: 68, y: 30 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 68, y: 30 },
              screenAlign: 'baseline',
            },
            // 2 comes toward 5's screen
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              showArrow: false,
              via: [{ x: 82, y: 36 }],
              to: { x: 72, y: 32 },
            },
            // 1 sets at the right elbow first…
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              showArrow: false,
              via: [{ x: 66, y: 52 }],
              to: { x: 68, y: 40 },
            },
            {
              kind: 'screen',
              fromPlayer: 1,
              forPlayer: 2,
              to: { x: 68, y: 40 },
              screenAlign: 'baseline',
            },
            // …then 2 curves right off 1's screen to the top of the 3 as 5 rolls
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [
                { x: 74, y: 46 },
                { x: 68, y: 56 },
                { x: 58, y: 64 },
              ],
              to: { x: 55, y: 68 }, // top of the 3
            },
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              parallel: true,
              via: [{ x: 50, y: 24 }],
              to: { x: 38, y: 16 }, // left block
            },
          ],
          caption: '5 downs for 2 — 1 bumps at the elbow as 2 flares to the top and 5 rolls.',
        },
      ];
    case 'carolina':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 6, 52, true), // deep left wing with the ball
            P(2, 4, 8), // left corner
            P(3, 96, 8), // right corner
            P(4, 50, 68), // top of the 3
            P(5, 38, 16), // left block
          ],
          actions: [],
          caption: '1 deep on the left wing — 4 at the top of the 3.',
        },
        {
          index: 1,
          label: 'Carolina',
          players: [
            P(1, 6, 52, true),
            P(2, 4, 8),
            P(3, 96, 8),
            P(4, 50, 68),
            P(5, 38, 16),
          ],
          actions: [
            // 3 sets a horizontal screen just above 4 (toward the rim)
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              showArrow: false,
              via: [
                { x: 70, y: 20 },
                { x: 52, y: 36 },
              ],
              to: { x: 50, y: 58 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 4,
              to: { x: 50, y: 58 },
              screenAlign: 'baseline',
            },
            // 4 angles right off the screen to the right block
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              parallel: true,
              via: [
                { x: 58, y: 52 },
                { x: 64, y: 36 },
                { x: 64, y: 24 },
              ],
              to: { x: 62, y: 16 },
            },
          ],
          caption: '3 screens above 4 — 4 cuts angled right to the right block.',
        },
      ];
    case 'celtic':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 72, 74), // deep right slot
            P(2, 93, 42, true), // right wing with the ball
            P(3, 62, 16), // right block
          ],
          actions: [],
          caption: '2 on the right wing — 1 deep in the right slot, 3 on the right block.',
        },
        {
          index: 1,
          label: 'Celtic',
          players: [
            P(1, 72, 74),
            P(2, 93, 42, true),
            P(3, 62, 16),
          ],
          actions: [
            // 3 sets a horizontal down screen above 1
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              showArrow: false,
              via: [{ x: 68, y: 36 }],
              to: { x: 72, y: 62 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 1,
              to: { x: 72, y: 62 },
              screenAlign: 'baseline',
            },
            // 1 angles right off the screen to the right block
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              via: [
                { x: 80, y: 58 },
                { x: 78, y: 40 },
                { x: 70, y: 24 },
              ],
              to: { x: 62, y: 16 },
            },
            // then 3 sets a vertical ball screen left of 2
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              showArrow: false,
              via: [{ x: 78, y: 52 }],
              to: { x: 84, y: 44 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 2,
              to: { x: 84, y: 44 },
              screenAlign: 'sideline',
            },
            // 2 angles left off the screen to just above the free throw line
            {
              kind: 'dribble',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 76, y: 52 },
                { x: 62, y: 54 },
                { x: 52, y: 50 },
              ],
              to: { x: 50, y: 46 },
            },
          ],
          caption: '3 downs for 1 to the block, then ballscreens for 2 into the middle.',
        },
      ];
    case 'chicago':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 50, 68, true), // top of the 3 with the ball
            P(2, 6, 18), // high left corner
            P(5, 34, 40), // left elbow
          ],
          actions: [],
          caption: '1 at the top — 2 in the high left corner, 5 ready to pin.',
        },
        {
          index: 1,
          label: 'Chicago',
          players: [
            P(1, 50, 68, true),
            P(2, 6, 18),
            P(5, 34, 40),
          ],
          actions: [
            // 5 takes a left-angled path into a horizontal down screen
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              showArrow: false,
              via: [{ x: 22, y: 30 }],
              to: { x: 16, y: 24 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 16, y: 24 },
              screenAlign: 'baseline',
            },
            // 1 dribbles to the left wing (inside the 3) as 2 comes off the pin for the DHO
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 32, y: 58 }],
              to: { x: 22, y: 40 },
            },
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 10, y: 28 },
                { x: 14, y: 34 },
              ],
              to: { x: 20, y: 42 }, // meet 1 inside the 3 on the left wing
            },
          ],
          caption: '5 pins for 2 — 1 and 2 meet on the left wing for the DHO.',
        },
      ];
    case 'chin':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 70, 64, true), // right slot with the ball
            P(2, 93, 42), // right wing
            P(3, 8, 44), // left wing
            P(4, 30, 64), // left slot
            P(5, 50, 40), // middle of the free throw line
          ],
          actions: [],
          caption: '1 in the right slot — 5 at the nail, 4 in the left slot.',
        },
        {
          index: 1,
          label: 'Chin',
          players: [
            P(1, 70, 64, true),
            P(2, 93, 42),
            P(3, 8, 44),
            P(4, 30, 64),
            P(5, 50, 40),
          ],
          actions: [
            // 5 sets a horizontal screen above 4
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 30, y: 52 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 4,
              to: { x: 30, y: 52 },
              screenAlign: 'baseline',
            },
            // 1 passes to 2
            { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
            // 4 finishes the cut to the right block first…
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              via: [
                { x: 24, y: 48 },
                { x: 36, y: 32 },
                { x: 52, y: 20 },
              ],
              to: { x: 62, y: 16 },
            },
            // …then 5 moves into the ball screen for 1
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              showArrow: false,
              via: [{ x: 48, y: 58 }],
              to: { x: 62, y: 64 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 1,
              to: { x: 62, y: 64 },
              screenAlign: 'sideline',
            },
            // 1 cuts once 5 has arrived and set the screen
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              via: [
                { x: 58, y: 72 },
                { x: 42, y: 74 },
              ],
              to: { x: 30, y: 64 },
            },
          ],
          caption: '5 screens for 4 to the block, then ballscreens 1 into the left slot.',
        },
      ];
    case 'chop':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 58, 74, true), // deeper and left of the right slot
            P(2, 93, 42), // right wing
            P(3, 4, 8), // left corner
            P(4, 30, 64), // left slot
            P(5, 62, 16), // right block
          ],
          actions: [],
          caption: '1 deep left of the right slot — 4 ready to chop across.',
        },
        {
          index: 1,
          label: 'Chop',
          players: [
            P(1, 58, 74, true),
            P(2, 93, 42),
            P(3, 4, 8),
            P(4, 30, 64),
            P(5, 62, 16),
          ],
          actions: [
            // 4 sets a horizontal screen left of 1
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 50, y: 74 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 50, y: 74 },
              screenAlign: 'sideline',
            },
            // 1 angles left to the left wing as 4 starts cutting to the left block
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [
                { x: 42, y: 70 },
                { x: 24, y: 58 },
              ],
              to: { x: 12, y: 48 },
            },
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              parallel: true,
              showArrow: false,
              via: [{ x: 48, y: 56 }],
              to: { x: 46, y: 40 }, // free throw line
            },
            // once 4 hits the FT line, finish to the left block as 2 cuts to the right elbow
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              via: [{ x: 42, y: 28 }],
              to: { x: 38, y: 16 },
            },
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 82, y: 50 },
                { x: 70, y: 48 },
              ],
              to: { x: 62, y: 40 }, // right elbow
            },
          ],
          caption: '4 chops for 1, then dives — 2 fills the elbow as 4 clears the nail.',
        },
      ];
    case 'clear':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 70, 64, true), // right slot
            P(2, 93, 42), // right wing
            P(3, 8, 44), // left wing
            P(4, 30, 64), // left slot
            P(5, 50, 40), // middle of the free throw line
          ],
          actions: [],
          caption: 'Clear the side — 2 and 5 ready to relocate.',
        },
        {
          index: 1,
          label: 'Clear',
          players: [
            P(1, 70, 64, true),
            P(2, 93, 42),
            P(3, 8, 44),
            P(4, 30, 64),
            P(5, 50, 40),
          ],
          actions: [
            // 2 cuts on a right angle to the left corner
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [
                { x: 88, y: 28 },
                { x: 50, y: 12 },
                { x: 20, y: 10 },
              ],
              to: { x: 4, y: 8 },
            },
            // 5 moves a little right of the right elbow
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              parallel: true,
              to: { x: 70, y: 40 },
            },
          ],
          caption: '2 clears to the left corner as 5 slides to the right elbow.',
        },
      ];
    case 'doubleDrag':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 82, 78, true), // high right wing, above the 3
            P(4, 52, 68), // centered, just above the arc
            P(5, 40, 68), // centered, just above the arc
          ],
          actions: [],
          caption: '1 brings it up the high wing — 4 and 5 trail for the double drag.',
        },
        {
          index: 1,
          label: 'Double drag',
          players: [
            P(1, 82, 78, true),
            P(4, 52, 68),
            P(5, 40, 68),
          ],
          actions: [
            // 4 & 5 sprint in unison to screen spots (tight to 1)
            { kind: 'move', fromPlayer: 4, to: { x: 74, y: 72 } },
            { kind: 'move', fromPlayer: 5, to: { x: 66, y: 68 }, parallel: true },
            // Screens + 1's full path start together — one continuous arrow
            { kind: 'screen', fromPlayer: 4, forPlayer: 1, to: { x: 74, y: 72 } },
            { kind: 'screen', fromPlayer: 5, forPlayer: 1, to: { x: 66, y: 68 }, parallel: true },
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              // jab right, then left of 4/5, stop near FT line
              via: [
                { x: 90, y: 76 },
                { x: 78, y: 82 },
                { x: 56, y: 70 },
                { x: 44, y: 52 },
              ],
              to: { x: 40, y: 40 },
            },
          ],
          caption: '4 sets the first drag; 5 trails with the second screen.',
        },
      ];
    case 'downScreen':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 30, 64, true), // left slot with the ball
            P(2, 93, 42), // right wing
            P(3, 70, 64), // right slot
          ],
          actions: [],
          caption: '1 in the left slot — 3 ready to pin down for 2.',
        },
        {
          index: 1,
          label: 'Pin down',
          players: [
            P(1, 30, 64, true),
            P(2, 93, 42),
            P(3, 70, 64),
          ],
          actions: [
            // 3 drops to screen 2's defender on the lower left
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              showArrow: false,
              via: [{ x: 76, y: 52 }],
              to: { x: 82, y: 36 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 2,
              to: { x: 82, y: 36 },
              screenAlign: 'baseline',
            },
            // 2 sets up the defender toward the rim, then wraps around 3 to the right slot
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [
                { x: 90, y: 32 },
                { x: 92, y: 44 },
                { x: 84, y: 56 },
              ],
              to: { x: 70, y: 64 },
            },
          ],
          caption: '3 pins down — 2 sets up the cut and wraps to the right slot.',
        },
      ];
    case 'crossScreen':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 62, 16), // right block
            P(5, 38, 16), // left block
          ],
          actions: [],
          caption: '5 on the left block — 1 on the right block.',
        },
        {
          index: 1,
          label: 'Cross screen',
          players: [
            P(1, 62, 16),
            P(5, 38, 16),
          ],
          actions: [
            // 1 sets a vertical screen to the right of 5
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              showArrow: false,
              to: { x: 48, y: 16 },
            },
            {
              kind: 'screen',
              fromPlayer: 1,
              forPlayer: 5,
              to: { x: 48, y: 16 },
              screenAlign: 'sideline',
            },
            // 5 uses it on a right angle toward half court into the right block
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              parallel: true,
              via: [
                { x: 48, y: 28 },
                { x: 58, y: 24 },
              ],
              to: { x: 62, y: 16 },
            },
          ],
          caption: '1 crosses for 5 — 5 cuts right-angled to the right block.',
        },
      ];
    case 'cyclone':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 50, 68, true), // top of the 3 with the ball
            P(2, 93, 42), // right wing
            P(3, 4, 8), // left corner
            P(4, 38, 16), // left block
            P(5, 34, 40), // left elbow
          ],
          actions: [],
          caption: '1 at the top — corners and post ready to cyclone.',
        },
        {
          index: 1,
          label: 'Cyclone',
          players: [
            P(1, 50, 68, true),
            P(2, 93, 42),
            P(3, 4, 8),
            P(4, 38, 16),
            P(5, 34, 40),
          ],
          actions: [
            // 3 & 2 swap corners as 4 steps right to screen for 2
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              via: [
                { x: 30, y: 10 },
                { x: 70, y: 12 },
              ],
              to: { x: 94, y: 16 }, // high right corner
            },
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 78, y: 18 },
                { x: 50, y: 10 },
                { x: 24, y: 8 },
              ],
              to: { x: 4, y: 8 }, // left corner — angled baseline-side of 4's screen
            },
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              parallel: true,
              showArrow: false,
              to: { x: 46, y: 16 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              to: { x: 46, y: 16 },
              screenAlign: 'sideline',
              parallel: true,
            },
            // then 5 downs for 4 on a slight right angle as 1 relocates to the left wing
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              showArrow: false,
              via: [{ x: 40, y: 32 }],
              to: { x: 44, y: 26 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 4,
              to: { x: 44, y: 26 },
              screenAlign: 'baseline',
              parallel: true,
            },
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              via: [{ x: 30, y: 60 }],
              to: { x: 12, y: 48 }, // left wing
            },
            // finally 4 comes off 5 on a left angle to the top of the 3
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              via: [
                { x: 36, y: 36 },
                { x: 40, y: 52 },
              ],
              to: { x: 50, y: 68 },
            },
          ],
          caption: 'Corners swap, 4 screens, 5 downs — 4 flares to the top as 1 clears left.',
        },
      ];
    case 'diamond':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 50, 80, true), // deep top of the 3 with the ball
            P(2, 50, 18), // below the basket, stepped toward half court
            P(3, 50, 50), // top of the key
            P(4, 66, 40), // right elbow
            P(5, 34, 40), // left elbow
          ],
          actions: [],
          caption: 'Diamond set — elbows and nail ready to screen.',
        },
        {
          index: 1,
          label: 'Diamond',
          players: [
            P(1, 50, 80, true),
            P(2, 50, 18),
            P(3, 50, 50),
            P(4, 66, 40),
            P(5, 34, 40),
          ],
          actions: [
            // 5 & 4 set vertical screens together
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 40, y: 18 },
            },
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              parallel: true,
              showArrow: false,
              to: { x: 58, y: 50 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 40, y: 18 },
              screenAlign: 'sideline',
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 3,
              to: { x: 58, y: 50 },
              screenAlign: 'sideline',
              parallel: true,
            },
            // 2 & 3 cut together — 2 baseline-side to left wing, 3 halfcourt-side to right wing
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [
                { x: 28, y: 12 },
                { x: 14, y: 26 },
              ],
              to: { x: 8, y: 44 },
            },
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              parallel: true,
              via: [
                { x: 62, y: 58 },
                { x: 78, y: 52 },
              ],
              to: { x: 93, y: 42 },
            },
          ],
          caption: 'Elbows screen together — 2 and 3 flare to opposite wings.',
        },
      ];
    case 'dive':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 8, 44, true), // left wing with the ball
            P(5, 34, 40), // left elbow
          ],
          actions: [],
          caption: '1 holds on the left wing — 5 starts at the left elbow.',
        },
        {
          index: 1,
          label: 'Dive',
          players: [
            P(1, 8, 44, true),
            P(5, 34, 40),
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              via: [{ x: 36, y: 28 }],
              to: { x: 38, y: 16 }, // left block
            },
          ],
          caption: '5 dives from the left elbow to the left block.',
        },
      ];
    case 'doubleScreen':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 50, 68, true), // top of the 3 with the ball
            P(2, 50, 10), // under the basket
            P(3, 96, 8), // right corner
            P(4, 30, 24), // upper-left of 5
            P(5, 40, 30), // left mid-post
          ],
          actions: [],
          caption: '2 starts under the basket — 4 and 5 prepare the double screen.',
        },
        {
          index: 1,
          label: 'Double screen',
          players: [
            P(1, 50, 68, true),
            P(2, 50, 10),
            P(3, 96, 8),
            P(4, 30, 24),
            P(5, 40, 30),
          ],
          actions: [
            // 4 and 5 set the double screen together on 2's lower-left side
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 34, y: 18 },
            },
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              parallel: true,
              showArrow: false,
              to: { x: 42, y: 22 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              to: { x: 34, y: 18 },
              screenAlign: 'baseline',
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 42, y: 22 },
              screenAlign: 'baseline',
              parallel: true,
            },
            // 2 comes off baseline-side on an angle to the left wing
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [
                { x: 38, y: 8 },
                { x: 20, y: 16 },
              ],
              to: { x: 8, y: 44 },
            },
          ],
          caption: '4 and 5 screen together — 2 curls baseline-side to the left wing.',
        },
      ];
    case 'drag':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 72, 76, true), // deep right slot with the ball
            P(4, 28, 76), // deep left slot
          ],
          actions: [],
          caption: '1 brings it up the right slot — 4 trails on the left.',
        },
        {
          index: 1,
          label: 'Drag',
          players: [
            P(1, 72, 76, true),
            P(4, 28, 76),
          ],
          actions: [
            // 4 sprints across to screen left of 1 as 1 drifts right
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 64, y: 72 },
            },
            {
              kind: 'dribble',
              fromPlayer: 1,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 80, y: 72 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 64, y: 72 },
              screenAlign: 'sideline',
            },
            // After 4 arrives, 1 angles toward half court to clear the screen
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'line',
              via: [{ x: 74, y: 82 }],
              to: { x: 50, y: 70 },
            },
          ],
          caption: '4 drags into the screen — 1 snakes over the top to the point.',
        },
      ];
    case 'dho':
      return [
        {
          index: 0,
          label: 'Dribble Handoff',
          players: [
            P(1, 50, 70, true), // top of the three-point line
            P(2, 93, 42), // right wing
          ],
          actions: [
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'line',
              to: { x: 84, y: 36 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
          ],
          caption: '1 dribbles to the upper-left of 2, then delivers the handoff.',
        },
      ];
    case 'dribblePush':
      return [
        {
          index: 0,
          label: 'Dribble Push',
          players: [
            P(1, 72, 76, true), // deep right slot with the ball
            P(2, 93, 42), // right wing
          ],
          actions: [
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'line',
              to: { x: 93, y: 42 },
            },
            {
              kind: 'move',
              fromPlayer: 2,
              parallel: true,
              style: 'arc',
              via: [{ x: 55, y: 16 }],
              to: { x: 4, y: 8 }, // angled baseline cut to the left corner
            },
          ],
          caption: '1 pushes to the right wing as 2 cuts along the baseline to the left corner.',
        },
      ];
    case 'drift':
      return [
        {
          index: 0,
          label: 'Drift',
          players: [
            P(1, 60, 67), // between the right slot and top of the three
            P(2, 93, 42, true), // right wing with the ball
            P(4, 66, 40), // right elbow
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              showArrow: false,
              to: { x: 58, y: 40 }, // between the nail and right elbow
            },
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              to: { x: 70, y: 64 }, // return to the right slot
            },
          ],
          caption: '1 drifts into the foul-line gap, then recovers to the right slot.',
        },
      ];
    case 'duckIn':
      return [
        {
          index: 0,
          label: 'Duck-In',
          players: [
            P(1, 93, 42, true), // right wing with the ball
            P(5, 62, 16), // right block
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 53, y: 11 }, // duck in toward the basket
            },
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              to: { x: 62, y: 24 }, // seal and pop just above the starting block
            },
          ],
          caption: '5 ducks in toward the rim, then works back to the high post.',
        },
      ];
    case 'elevate':
      return [
        {
          index: 0,
          label: 'Pin & lift',
          players: [
            P(4, 30, 64), // left slot
            P(3, 8, 44, true), // left wing with the ball
            P(1, 50, 50), // top of the key
            P(5, 62, 16), // right block
            P(2, 93, 42), // right wing
          ],
          actions: [
            // 1 steps down to screen above 4's defender
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              showArrow: false,
              to: { x: 30, y: 58 },
            },
            {
              kind: 'screen',
              fromPlayer: 1,
              forPlayer: 4,
              to: { x: 30, y: 58 },
              screenAlign: 'baseline',
            },
            // 4 angles left off the screen to the left block
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              via: [{ x: 20, y: 40 }],
              to: { x: 38, y: 16 },
            },
            {
              kind: 'move',
              fromPlayer: 5,
              parallel: true,
              style: 'line',
              to: { x: 70, y: 64 }, // 5 lifts to the right slot
            },
          ],
          caption: '1 pins down for 4 — 5 lifts to the right slot while 2 holds the wing.',
        },
        {
          index: 1,
          label: 'Elevate',
          players: [
            P(3, 8, 44), // left wing
            P(1, 28, 76, true), // deep left slot with the ball
            P(4, 56, 62), // a step inside the 3, between the right elbow and the nail
            P(5, 62, 16), // right block
            P(2, 96, 8), // right corner
          ],
          actions: [
            // 4 walks over to set the screen first
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 40, y: 72 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 40, y: 72 }, // right of 1's defender
              screenAlign: 'sideline',
            },
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'line',
              to: { x: 93, y: 42 }, // 2 lifts to the right wing
            },
            // 1 angles right around 4's screen to just outside the right elbow
            {
              kind: 'dribble',
              fromPlayer: 1,
              parallel: true,
              style: 'arc',
              via: [{ x: 44, y: 80 }],
              to: { x: 70, y: 40 },
            },
          ],
          caption: '4 screens for 1 — 1 elevates around it to the right elbow area.',
        },
      ];
    case 'elevator':
      return [
        {
          index: 0,
          label: 'Elevator',
          players: [
            P(1, 50, 50, true), // top of the key
            P(2, 50, 12), // under the basket
            P(4, 26, 40), // left of the left elbow
            P(3, 18, 32), // diagonally upper-left of 4
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 22, y: 36 }],
              to: { x: 8, y: 44 }, // through the open doors to the left wing
            },
            // Once 2 clears the gap, 3 and 4 close together
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'line',
              showArrow: false,
              to: { x: 20, y: 36 },
            },
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 26, y: 36 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 2,
              to: { x: 20, y: 36 },
              screenAlign: 'sideline',
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              parallel: true,
              to: { x: 26, y: 36 },
              screenAlign: 'sideline',
            },
          ],
          caption: '2 runs through the open doors to the left wing, then 3 and 4 close the gap.',
        },
      ];
    case 'fade':
      return [
        {
          index: 0,
          label: 'Fade',
          players: [
            P(1, 30, 64, true), // left slot with the ball
            P(4, 70, 64), // right slot
            P(2, 90, 34), // low right wing
          ],
          actions: [
            // 4 drops in to screen below and left of 2's defender
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 85, y: 38 }, // just inside the arc on the right wing
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              to: { x: 85, y: 38 },
              screenAlign: 'baseline',
            },
            // 2 dips toward the screen, then fades to the right corner
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [
                { x: 88, y: 42 }, // first move toward the right wing
                { x: 96, y: 34 }, // turn toward the right sideline
              ],
              to: { x: 96, y: 8 },
            },
            {
              kind: 'dribble',
              fromPlayer: 1,
              parallel: true,
              style: 'line',
              to: { x: 70, y: 64 }, // 1 fills the right slot
            },
          ],
          caption: '4 pins below — 2 fades off it to the corner as 1 slides over.',
        },
      ];
    case 'fillCut':
      return [
        {
          index: 0,
          label: 'Fill Cut',
          players: [
            P(1, 8, 44, true), // left wing with the ball
            P(2, 70, 64), // right slot
            P(3, 93, 42), // right wing
            P(4, 62, 16), // right block
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'line',
              to: { x: 30, y: 64 }, // fill the left slot
            },
            {
              kind: 'move',
              fromPlayer: 3,
              parallel: true,
              style: 'line',
              to: { x: 70, y: 64 }, // fill the right slot
            },
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'line',
              to: { x: 93, y: 42 }, // fill the right wing
            },
          ],
          caption: '2, 3, and 4 fill the open perimeter spots together.',
        },
      ];
    case 'flare':
      return [
        {
          index: 0,
          label: 'Flare',
          players: [
            P(1, 30, 64, true), // left slot with the ball
            P(2, 70, 64), // right slot
            P(3, 93, 42), // right wing
          ],
          actions: [
            // 3 steps up to screen on the arc in the right slot
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'line',
              showArrow: false,
              to: { x: 70, y: 61 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 2,
              to: { x: 70, y: 61 },
              screenAlign: 'baseline',
            },
            // 2 flares off the screen, curving toward the right sideline
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 84, y: 58 }],
              to: { x: 93, y: 42 },
            },
          ],
          caption: '3 flare screens — 2 angles off it to the right wing.',
        },
      ];
    case 'flash':
      return [
        {
          index: 0,
          label: 'Flash',
          players: [
            P(4, 38, 16), // left block
            P(1, 70, 64, true), // right slot with the ball
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              to: { x: 62, y: 40 }, // flash to the right elbow
            },
          ],
          caption: '4 flashes hard from the left block to the right elbow.',
        },
      ];
    case 'flat':
      return [
        {
          index: 0,
          label: 'Flat',
          players: [
            P(1, 28, 76, true), // deep left slot with the ball
            P(5, 62, 16), // right block
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 50, y: 63 }, // right on the arc at the top
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 1,
              to: { x: 50, y: 63 },
              screenAlign: 'baseline',
            },
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [
                { x: 50, y: 71 }, // directly below the screen
                { x: 40, y: 58 }, // curve out toward the left sideline
              ],
              to: { x: 38, y: 40 }, // left elbow
            },
          ],
          caption: '5 sets the flat screen — 1 loops below it and curls to the left elbow.',
        },
      ];
    case 'flex':
      return [
        {
          index: 0,
          label: 'Flex',
          players: [
            P(5, 62, 16), // right block
            P(3, 96, 8), // right corner
            P(2, 8, 44), // left wing
            P(1, 30, 64, true), // left slot with the ball
            P(4, 70, 64), // right slot
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 68, y: 16 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 3,
              to: { x: 68, y: 16 },
              screenAlign: 'sideline',
            },
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              via: [{ x: 78, y: 24 }], // angle toward half court
              to: { x: 38, y: 16 }, // left block
            },
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 68, y: 30 }, // below 5's screening position
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 5,
              to: { x: 68, y: 30 },
              screenAlign: 'baseline',
            },
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              via: [{ x: 86, y: 42 }], // bow toward the right sideline
              to: { x: 70, y: 64 }, // right slot
            },
          ],
          caption: '5 flex screens for 3, then uses 4’s screen to curl into the right slot.',
        },
      ];
    case 'flip':
      return [
        {
          index: 0,
          label: 'Flip',
          players: [
            P(1, 8, 44, true), // left wing with the ball
            P(2, 30, 64), // left slot
            P(4, 38, 40), // left elbow
          ],
          actions: [
            // 2 curves toward the left sideline into the mid-post
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              showArrow: false,
              via: [{ x: 18, y: 48 }],
              to: { x: 28, y: 28 }, // slightly left, between left block and left elbow
            },
            // then steps to the baseline side of 4 to set the screen
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'line',
              showArrow: false,
              to: { x: 38, y: 34 },
            },
            {
              kind: 'screen',
              fromPlayer: 2,
              forPlayer: 4,
              to: { x: 38, y: 34 },
              screenAlign: 'baseline',
            },
            // 4 curls around 2 toward the right, finishing at the left block
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              via: [{ x: 52, y: 30 }],
              to: { x: 38, y: 16 },
            },
          ],
          caption: '2 flips into the screen above 4 — 4 curls off it to the left block.',
        },
      ];
    case 'flipBallScreen':
      return [
        {
          index: 0,
          label: 'Flip Ball Screen',
          players: [
            P(1, 82, 70, true), // between deep right slot and right wing, closer to half court
            P(4, 62, 16), // right block
          ],
          actions: [
            // 4 first sets a vertical screen left of 1's defender
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 74, y: 64 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 74, y: 64 },
              screenAlign: 'sideline',
            },
            // then flips on a slight curve toward the baseline to the right of 1
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              showArrow: false,
              via: [{ x: 78, y: 50 }],
              to: { x: 84, y: 56 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 84, y: 56 },
              screenAlign: 'sideline',
            },
            // 1 steps slightly left, then curves toward the right sideline into the wing
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'line',
              showArrow: false,
              to: { x: 76, y: 68 },
            },
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 88, y: 58 }],
              to: { x: 84, y: 32 }, // inside the right wing, closer to the basket
            },
          ],
          caption: '4 flips the ball screen from left to right — 1 attacks the wing off the second angle.',
        },
      ];
    case 'flood':
      return [
        {
          index: 0,
          label: 'Flood',
          players: [
            P(2, 8, 44), // left wing
            P(1, 30, 64, true), // left slot with the ball
            P(4, 38, 40), // left elbow
            P(5, 62, 40), // right elbow
            P(3, 93, 42), // right wing
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              to: { x: 80, y: 12 }, // between the right block and right corner
            },
            {
              kind: 'move',
              fromPlayer: 2,
              parallel: true,
              style: 'line',
              to: { x: 96, y: 8 }, // right corner
            },
          ],
          caption: '4 and 2 flood the right baseline together.',
        },
      ];
    case 'floppy':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 50, 78, true), // stays at the top with the ball
            P(2, 50, 14), // baseline runner under the rim
            P(3, 24, 40), // start wide — will step in for the stagger
            P(4, 30, 28),
            P(5, 66, 28), // single screen (right)
          ],
          actions: [],
          caption: '1 holds at the top — 2 reads double (3/4) or single (5).',
        },
        {
          index: 1,
          label: 'Double → left wing',
          players: [
            P(1, 50, 78, true),
            P(2, 50, 14),
            P(3, 24, 40),
            P(4, 30, 28),
            P(5, 66, 28),
          ],
          actions: [
            // 3 & 4 step toward 2 to set the staggered screens
            { kind: 'move', fromPlayer: 4, style: 'line', to: { x: 40, y: 20 } },
            { kind: 'move', fromPlayer: 3, style: 'line', to: { x: 34, y: 30 } },
            { kind: 'screen', fromPlayer: 4, forPlayer: 2, to: { x: 40, y: 20 } },
            { kind: 'screen', fromPlayer: 3, forPlayer: 2, to: { x: 34, y: 30 }, parallel: true },
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 42, y: 16 },
                { x: 32, y: 24 },
                { x: 22, y: 36 },
              ],
              to: { x: 16, y: 48 }, // left wing
            },
          ],
          caption: '3 & 4 step in for the stagger — 2 curls to the left wing.',
        },
        {
          index: 2,
          label: 'Single → right wing',
          players: [
            P(1, 50, 78, true),
            P(2, 50, 14),
            P(3, 24, 40),
            P(4, 30, 28),
            P(5, 66, 28),
          ],
          actions: [
            // 5 steps toward 2 to set the single screen
            { kind: 'move', fromPlayer: 5, style: 'line', to: { x: 58, y: 22 } },
            { kind: 'screen', fromPlayer: 5, forPlayer: 2, to: { x: 58, y: 22 } },
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 60, y: 16 },
                { x: 68, y: 24 },
                { x: 78, y: 36 },
              ],
              to: { x: 84, y: 48 }, // right wing
            },
          ],
          caption: '5 steps in for the screen — 2 curls to the right wing.',
        },
      ];
    case 'gaggle':
      return [
        {
          index: 0,
          label: 'Gaggle',
          players: [
            P(2, 8, 44, true), // left wing with the ball
            P(4, 30, 64), // left slot
            P(1, 70, 64), // right slot
            P(3, 93, 42), // right wing
            P(5, 38, 16), // left block
          ],
          actions: [
            // 1 screens slightly above and left of 3's start
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              showArrow: false,
              to: { x: 80, y: 46 },
            },
            {
              kind: 'screen',
              fromPlayer: 1,
              forPlayer: 3,
              to: { x: 80, y: 46 },
              screenAlign: 'baseline',
            },
            // 4 sets a vertical screen slightly above the right elbow
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 62, y: 48 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 3,
              to: { x: 62, y: 48 },
              screenAlign: 'sideline',
            },
            // 3 dips inside the arc, then curves up to the top of the 3
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              via: [
                { x: 78, y: 52 }, // slightly below the three-point line
                { x: 62, y: 72 },
              ],
              to: { x: 50, y: 70 },
            },
            // 1 fades to the left corner, curling baseline-side under 5
            {
              kind: 'move',
              fromPlayer: 1,
              parallel: true,
              style: 'arc',
              via: [{ x: 42, y: 8 }],
              to: { x: 4, y: 8 },
            },
          ],
          caption: '1 and 4 gaggle the screens — 3 loops to the top, 1 clears to the corner.',
        },
      ];
    case 'gagglePost':
      return [
        {
          index: 0,
          label: 'Gaggle Post',
          players: [
            P(2, 8, 44), // left wing
            P(4, 30, 64), // left slot
            P(1, 70, 64), // right slot
            P(3, 93, 42, true), // right wing with the ball
            P(5, 62, 16), // right block
          ],
          actions: [
            // 4 and 1 walk into their screens together
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 20, y: 46 },
            },
            {
              kind: 'move',
              fromPlayer: 1,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 38, y: 48 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              to: { x: 20, y: 46 },
              screenAlign: 'baseline',
            },
            {
              kind: 'screen',
              fromPlayer: 1,
              forPlayer: 2,
              parallel: true,
              to: { x: 38, y: 48 },
              screenAlign: 'sideline',
            },
            // 2 dips inside the arc, then curves up to the top of the 3
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [
                { x: 22, y: 52 },
                { x: 38, y: 72 },
              ],
              to: { x: 50, y: 70 },
            },
            // 4 fades to the right corner, curling baseline-side under 5's start
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'arc',
              via: [{ x: 58, y: 8 }],
              to: { x: 96, y: 8 },
            },
            // 5 crosses to the left block with 2's cut
            {
              kind: 'move',
              fromPlayer: 5,
              parallel: true,
              style: 'line',
              to: { x: 38, y: 16 },
            },
          ],
          caption: '4 and 1 gaggle the screens — 2 loops to the top as 4 clears and 5 posts opposite.',
        },
      ];
    case 'hammer':
      return [
        {
          index: 0,
          label: 'Hammer',
          players: [
            P(1, 18, 54, true), // between left wing and left slot
            P(2, 93, 42), // right wing
            P(4, 62, 16), // right block
          ],
          actions: [
            // 4 steps up to screen below 2's defender
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 88, y: 28 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              to: { x: 88, y: 28 },
              screenAlign: 'baseline',
            },
            // 2 fades to the right corner around the screen
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 96, y: 30 }],
              to: { x: 96, y: 8 },
            },
            // 1 clears to the left corner
            {
              kind: 'dribble',
              fromPlayer: 1,
              parallel: true,
              style: 'line',
              to: { x: 4, y: 8 },
            },
          ],
          caption: '4 hammers the corner screen — 2 fades off it as 1 clears weak.',
        },
      ];
    case 'hawk':
      return [
        {
          index: 0,
          label: 'Hawk',
          players: [
            P(1, 6, 72, true), // super deep left wing, closer to half court
            P(4, 28, 76), // deep left slot
            P(5, 38, 40), // left elbow
          ],
          actions: [
            // 5 steps toward half court and sets a horizontal screen
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 38, y: 48 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 4,
              to: { x: 38, y: 48 },
              screenAlign: 'baseline',
            },
            // 1 fills the left wing
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'line',
              to: { x: 8, y: 44 },
            },
            // 4 curls around 5 to the left block
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'arc',
              via: [{ x: 24, y: 48 }],
              to: { x: 38, y: 16 },
            },
          ],
          caption: '5 steps up to screen — 1 fills the wing as 4 curls to the block.',
        },
      ];
    case 'hiLo':
      return [
        {
          index: 0,
          label: 'Hi/Lo',
          players: [
            P(4, 50, 70), // top of the three-point line
            P(5, 62, 16), // right block
            P(15, 68, 19, false, true), // 5's defender, bottom-right of 5, toward half court
            P(1, 93, 42, true), // right wing with the ball
          ],
          actions: [
            { kind: 'pass', fromPlayer: 1, toPlayer: 4 },
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              to: { x: 55, y: 10 }, // duck toward the basket
            },
          ],
          caption: '1 hits 4 at the top — 5 seals and ducks in toward the rim.',
        },
      ];
    case 'hook':
      return [
        {
          index: 0,
          label: 'Hook',
          players: [
            P(1, 50, 78, true), // same top spot with the ball
            P(3, 70, 64), // right slot
            P(2, 94, 18), // high right corner
          ],
          actions: [
            // 3 sets a horizontal screen on 2's defender
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'line',
              showArrow: false,
              to: { x: 86, y: 28 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 2,
              to: { x: 86, y: 28 },
              screenAlign: 'baseline',
            },
            // 2 curls toward half court around 3, finishing below the left elbow
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 78, y: 48 }],
              to: { x: 38, y: 28 },
            },
            // 3 curves toward the right sideline back to the starting slot for the ball screen
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              showArrow: false,
              via: [{ x: 82, y: 58 }],
              to: { x: 70, y: 64 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 1,
              to: { x: 70, y: 64 },
              screenAlign: 'sideline',
            },
            // 1 attacks to the right wing, slight curve toward half court
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 68, y: 78 }],
              to: { x: 93, y: 42 },
            },
          ],
          caption: '3 hooks for 2 to the elbow, then flips into a ball screen for 1.',
        },
      ];
    case 'hookDouble':
      return [
        {
          index: 0,
          label: 'Hook Double',
          players: [
            P(1, 50, 78, true), // same top spot with the ball
            P(3, 70, 64), // right slot
            P(2, 94, 18), // high right corner
            P(4, 96, 8), // right corner
          ],
          actions: [
            // 3 sets a horizontal screen on 2's defender
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'line',
              showArrow: false,
              to: { x: 86, y: 28 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 2,
              to: { x: 86, y: 28 },
              screenAlign: 'baseline',
            },
            // 2 curls toward half court around 3, finishing below the left elbow
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 78, y: 48 }],
              to: { x: 38, y: 28 },
            },
            // 3 curves back to the starting slot — 4 stacks behind at the same time
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              showArrow: false,
              via: [{ x: 82, y: 58 }],
              to: { x: 70, y: 64 },
            },
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 76, y: 54 }, // behind 3, slightly right
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 1,
              to: { x: 70, y: 64 },
              screenAlign: 'sideline',
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              parallel: true,
              to: { x: 76, y: 54 },
              screenAlign: 'sideline',
            },
            // 1 attacks to the right wing, slight curve toward half court
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 68, y: 78 }],
              to: { x: 93, y: 42 },
            },
          ],
          caption: 'Same hook action — 4 stacks behind 3 for the double ball screen.',
        },
      ];
    case 'hoosier':
      return [
        {
          index: 0,
          label: 'Hoosier',
          players: [
            P(1, 30, 64, true), // left slot with the ball
            P(4, 70, 64), // right slot
            P(3, 38, 16), // left block
          ],
          actions: [
            // 4 screens to the right of 1's defender
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 40, y: 64 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 40, y: 64 },
              screenAlign: 'sideline',
            },
            // 1 angles toward half court around 4 into the right slot
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 46, y: 74 }],
              to: { x: 70, y: 64 },
            },
            // 4 drops two steps basket-side of the left elbow for a horizontal screen
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 38, y: 28 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 3,
              to: { x: 38, y: 28 },
              screenAlign: 'baseline',
            },
            // 3 tight-angles toward the left sideline around 4 into the left slot
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              via: [{ x: 24, y: 32 }],
              to: { x: 30, y: 64 },
            },
          ],
          caption: '4 screens for 1 across, then pins for 3 up the slot.',
        },
      ];
    case 'iso':
      return [
        {
          index: 0,
          label: 'Iso',
          players: [
            P(4, 4, 8), // left corner
            P(3, 8, 44), // left wing
            P(1, 30, 64), // left slot
            P(5, 38, 16), // left block
            P(2, 93, 42, true), // right wing with the ball
          ],
          actions: [
            {
              kind: 'dribble',
              fromPlayer: 2,
              style: 'line',
              showArrow: false,
              to: { x: 84, y: 42 }, // slight step left
            },
            {
              kind: 'dribble',
              fromPlayer: 2,
              style: 'line',
              to: { x: 62, y: 16 }, // right block
            },
          ],
          caption: 'Floor cleared left — 2 attacks off the right wing.',
        },
      ];
    case 'jayhawk':
      return [
        {
          index: 0,
          label: 'Jayhawk',
          players: [
            P(1, 72, 76, true), // deep right slot with the ball
            P(2, 94, 18), // high right corner
          ],
          actions: [
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 70, y: 52 }], // slight curve left
              to: { x: 82, y: 38 }, // right high mid post, closer to 2
            },
            {
              kind: 'move',
              fromPlayer: 2,
              parallel: true,
              style: 'line',
              to: { x: 93, y: 42 }, // right wing
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
          ],
          caption: '1 works to the high mid post as 2 lifts — then the kick-out.',
        },
      ];
    case 'jazz':
      return [
        {
          index: 0,
          label: 'Jazz',
          players: [
            P(2, 8, 44), // left wing
            P(1, 50, 78, true), // deep top of the three with the ball
            P(4, 38, 40), // left elbow
            P(5, 62, 40), // right elbow
            P(3, 93, 42), // right wing
          ],
          actions: [
            { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
            // 4 steps toward half court for a horizontal screen
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 38, y: 48 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 38, y: 48 },
              screenAlign: 'baseline',
            },
            // 1 cuts to the left block, angled toward the left sideline
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 28, y: 40 }],
              to: { x: 38, y: 16 },
            },
            // 1 flashes to the middle of the lane and sets a vertical screen
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              showArrow: false,
              to: { x: 50, y: 26 },
            },
            {
              kind: 'screen',
              fromPlayer: 1,
              forPlayer: 5,
              to: { x: 50, y: 26 },
              screenAlign: 'sideline',
            },
            // 5 cuts to the left block, slightly right of 1's screen
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              via: [{ x: 56, y: 28 }],
              to: { x: 38, y: 16 },
            },
            // 4 relocates to the free-throw line for a horizontal screen
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 50, y: 40 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 50, y: 40 },
              screenAlign: 'baseline',
            },
            // 1 takes one path to the left slot, angled slightly toward the right sideline
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 58, y: 48 }],
              to: { x: 30, y: 64 },
            },
          ],
          caption: 'Point-to-post Jazz — screens cascade into the left-side finish.',
        },
      ];
    case 'lob':
      return [
        {
          index: 0,
          label: 'Lob',
          players: [
            P(2, 8, 44), // left wing
            P(1, 88, 68, true), // deep high right wing
          ],
          actions: [
            // V-cut toward half court, then dive to the basket
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'line',
              showArrow: false,
              to: { x: 12, y: 50 },
            },
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'line',
              to: { x: 50, y: 12 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
          ],
          caption: '2 V-cuts, then dives for the lob from 1.',
        },
      ];
    case 'lobo':
      return [
        {
          index: 0,
          label: 'Lobo',
          players: [
            P(2, 30, 64), // left slot
            P(1, 70, 64, true), // right slot with the ball
            P(4, 50, 40), // middle of the foul line
          ],
          actions: [
            // 4 screens 2's defender
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 30, y: 56 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              to: { x: 30, y: 56 },
              screenAlign: 'baseline',
            },
            // 2 cuts to the basket on a left angle around 4
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 20, y: 40 }],
              to: { x: 50, y: 12 },
            },
            // 4 resets to screen left of 1's defender
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 60, y: 64 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 60, y: 64 },
              screenAlign: 'sideline',
            },
            // 1 attacks to the high left elbow around 4
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 58, y: 74 }],
              to: { x: 38, y: 48 },
            },
          ],
          caption: '4 pins for 2’s dive, then ballscreens 1 to the high left elbow.',
        },
      ];
    case 'logoPnr':
      return [
        {
          index: 0,
          label: 'Logo PNR',
          players: [
            P(5, 4, 8), // left corner
            P(2, 8, 44), // left wing
            P(4, 70, 64), // right slot
            P(1, 93, 42, true), // right wing with the ball
            P(3, 62, 16), // right block
          ],
          actions: [
            // 3 lifts slightly toward the high right corner
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'line',
              to: { x: 74, y: 18 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 3 },
            // 4 screens 1's defender
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 84, y: 42 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 84, y: 42 },
              screenAlign: 'sideline',
            },
            // 1 cuts to the right slot around 4, angled toward the right sideline
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 96, y: 52 }],
              to: { x: 70, y: 64 },
            },
            // 4 screens 3's defender as 3 attacks middle
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 68, y: 24 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 3,
              to: { x: 68, y: 24 },
              screenAlign: 'sideline',
            },
            {
              kind: 'dribble',
              fromPlayer: 3,
              style: 'arc',
              via: [{ x: 62, y: 30 }],
              to: { x: 50, y: 32 }, // middle of the key
            },
            // 4 rolls to the basket with 3's drive
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'line',
              to: { x: 55, y: 14 },
            },
          ],
          caption: '3 catches, 1 relocates off 4, then 3 attacks middle as 4 rolls.',
        },
      ];
    case 'loop':
      return [
        {
          index: 0,
          label: 'Loop',
          players: [
            P(2, 8, 44), // left wing
            P(4, 38, 16), // left block
            P(5, 70, 64), // right slot
            P(3, 93, 42), // right wing
            P(1, 50, 82, true), // logo with the ball
          ],
          actions: [
            // Triple stagger screens set together
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 30, y: 16 },
            },
            {
              kind: 'move',
              fromPlayer: 3,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 50, y: 14 }, // just above the basket
            },
            {
              kind: 'move',
              fromPlayer: 5,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 58, y: 16 }, // slightly left of the right block
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              to: { x: 30, y: 16 },
              screenAlign: 'sideline',
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 2,
              parallel: true,
              to: { x: 50, y: 14 },
              screenAlign: 'sideline',
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              parallel: true,
              to: { x: 58, y: 16 },
              screenAlign: 'sideline',
            },
            // 2 starts the baseline loop; 1 fills the left wing
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              showArrow: false,
              via: [{ x: 28, y: 8 }],
              to: { x: 50, y: 10 }, // reaches the basket
            },
            {
              kind: 'dribble',
              fromPlayer: 1,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 8, y: 44 },
            },
            // Once 2 hits the basket: finish to the right wing as 1/3 relocate
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 78, y: 8 }],
              to: { x: 93, y: 42 },
            },
            {
              kind: 'dribble',
              fromPlayer: 1,
              parallel: true,
              style: 'line',
              to: { x: 30, y: 64 }, // left slot
            },
            {
              kind: 'move',
              fromPlayer: 3,
              parallel: true,
              style: 'arc',
              via: [{ x: 24, y: 10 }], // below and around 4's screen
              to: { x: 8, y: 44 }, // left wing
            },
          ],
          caption: 'Triple stagger along the baseline — 2 loops, then 1 and 3 relocate.',
        },
      ];
    case 'miami':
      return [
        {
          index: 0,
          label: 'Miami',
          players: [
            P(2, 8, 44, true), // left wing with the ball
            P(5, 38, 40), // left elbow
            P(1, 38, 16), // left block
            P(3, 93, 42), // right wing
            P(4, 70, 64), // right slot
          ],
          actions: [
            { kind: 'pass', fromPlayer: 2, toPlayer: 5 },
            // 1 screens for 2 while 3/4 set the weak-side stagger
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              showArrow: false,
              to: { x: 14, y: 34 },
            },
            {
              kind: 'move',
              fromPlayer: 3,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 62, y: 16 }, // right block
            },
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 72, y: 26 }, // behind 3, more right
            },
            {
              kind: 'screen',
              fromPlayer: 1,
              forPlayer: 2,
              to: { x: 14, y: 34 },
              screenAlign: 'baseline',
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 2,
              parallel: true,
              to: { x: 62, y: 16 },
              screenAlign: 'sideline',
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              parallel: true,
              to: { x: 72, y: 26 },
              screenAlign: 'sideline',
            },
            // 2 loops baseline to the right wing under the screens
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [
                { x: 30, y: 8 },
                { x: 55, y: 8 },
                { x: 78, y: 16 },
              ],
              to: { x: 93, y: 42 },
            },
            // 5 pins above 1
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 22, y: 38 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 1,
              to: { x: 22, y: 38 },
              screenAlign: 'baseline',
            },
            // 1 comes to the left wing around 5's left side
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 10, y: 36 }],
              to: { x: 8, y: 44 },
            },
            { kind: 'pass', fromPlayer: 5, toPlayer: 1 },
          ],
          caption: '2 loops weak after the entry — 5 pins for 1 and hits the catch.',
        },
      ];
    case 'moon':
      return [
        {
          index: 0,
          label: 'Moon',
          players: [
            P(2, 8, 44, true), // left wing with the ball
            P(5, 38, 40), // left elbow
            P(1, 38, 16), // left block
            P(3, 93, 42), // right wing
            P(4, 70, 64), // right slot
          ],
          actions: [
            // 3 and 4 set the same weak-side stagger as Miami
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'line',
              showArrow: false,
              to: { x: 62, y: 16 },
            },
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 72, y: 26 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 1,
              to: { x: 62, y: 16 },
              screenAlign: 'sideline',
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              parallel: true,
              to: { x: 72, y: 26 },
              screenAlign: 'sideline',
            },
            // 1 loops to the right wing below 3 and 4
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              via: [
                { x: 30, y: 8 },
                { x: 55, y: 8 },
                { x: 78, y: 16 },
              ],
              to: { x: 93, y: 42 },
            },
            // 5 screens right of 2's defender
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 20, y: 44 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 20, y: 44 },
              screenAlign: 'sideline',
            },
            // 2 attacks to the left slot around 5 as 5 rolls
            {
              kind: 'dribble',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 22, y: 56 }],
              to: { x: 30, y: 64 },
            },
            {
              kind: 'move',
              fromPlayer: 5,
              parallel: true,
              style: 'line',
              to: { x: 50, y: 12 },
            },
          ],
          caption: '1 loops weak — 5 ballscreens 2 and rolls to the rim.',
        },
      ];
    case 'orlando':
      return [
        {
          index: 0,
          label: 'Orlando',
          players: [
            P(3, 30, 64), // left slot
            P(1, 70, 64, true), // right slot with the ball
            P(2, 93, 42), // right wing
          ],
          actions: [
            // 3 pins while 1 dribbles into the handoff
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'line',
              showArrow: false,
              to: { x: 72, y: 56 },
            },
            {
              kind: 'dribble',
              fromPlayer: 1,
              parallel: true,
              style: 'line',
              to: { x: 84, y: 36 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 2,
              to: { x: 72, y: 56 },
              screenAlign: 'baseline',
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
            // 2 comes off 3 to the top of the three
            {
              kind: 'dribble',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 78, y: 58 }],
              to: { x: 50, y: 70 },
            },
          ],
          caption: '3 pins at the elbow — 1 hands off to 2, who comes over the top.',
        },
      ];
    case 'phoenix':
      return [
        {
          index: 0,
          label: 'Phoenix',
          players: [
            P(2, 8, 44), // left wing
            P(4, 30, 64, true), // left slot with the ball
            P(1, 70, 64), // right slot
            P(3, 93, 42), // right wing
            P(5, 62, 16), // right block
          ],
          actions: [
            // 5 screens for 3
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 84, y: 32 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 3,
              to: { x: 84, y: 32 },
              screenAlign: 'baseline',
            },
            // 3 cuts to the left block below 5's screen
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              via: [{ x: 70, y: 12 }],
              to: { x: 38, y: 16 },
            },
            // 5 resets to screen right of 1's defender on the three-point line
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 74, y: 58 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 1,
              to: { x: 74, y: 58 },
              screenAlign: 'sideline',
            },
            // 1 angles right around 5 to the right block
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 86, y: 48 }],
              to: { x: 62, y: 16 },
            },
            { kind: 'pass', fromPlayer: 4, toPlayer: 5 },
            // 5 and 1 meet at the right wing for the handoff
            {
              kind: 'dribble',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 86, y: 42 },
            },
            {
              kind: 'move',
              fromPlayer: 1,
              parallel: true,
              style: 'line',
              to: { x: 93, y: 42 },
            },
            { kind: 'pass', fromPlayer: 5, toPlayer: 1 },
          ],
          caption: '5 screens both sides, then hands off to 1 on the right wing.',
        },
      ];
    case 'pickRoll':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 18, 48, true), // left wing with the ball
            P(2, 93, 42), // right wing, FT line extended, just outside the 3
            P(3, 96, 8), // right corner, further out
            P(4, 70, 64), // right slot, a bit closer
            P(5, 38, 16), // left block
          ],
          actions: [],
          caption: '1 on the left wing — 5 starts on the left block.',
        },
        {
          index: 1,
          label: 'Pick & roll',
          players: [
            P(1, 18, 48, true),
            P(2, 93, 42),
            P(3, 96, 8),
            P(4, 70, 64),
            P(5, 38, 16),
          ],
          actions: [
            // 5 curves up from the block — bow right, then into the screen (no mid-path arrow)
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              showArrow: false,
              via: [
                { x: 50, y: 24 },
                { x: 42, y: 38 },
              ],
              to: { x: 26, y: 48 },
            },
            { kind: 'screen', fromPlayer: 5, forPlayer: 1, to: { x: 26, y: 48 }, screenAlign: 'sideline' },
            // 1 turns the corner and clears the screen first
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              showArrow: false,
              via: [{ x: 24, y: 50 }],
              to: { x: 34, y: 48 },
            },
            // once 1 is past the screen, continue to the nail as 5 rolls
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 42, y: 46 }],
              to: { x: 50, y: 40 },
            },
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              parallel: true,
              via: [
                { x: 30, y: 38 },
                { x: 36, y: 24 },
              ],
              to: { x: 42, y: 12 },
            },
          ],
          caption: '5 curves into a sideline-parallel screen — 1 clears it, then 5 rolls.',
        },
      ];
    case 'pickPop':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 18, 48, true), // left wing with the ball
            P(2, 93, 42), // right wing, FT line extended, just outside the 3
            P(3, 96, 8), // right corner, further out
            P(4, 70, 64), // right slot, a bit closer
            P(5, 38, 16), // left block
          ],
          actions: [],
          caption: '1 on the left wing — 5 starts on the left block.',
        },
        {
          index: 1,
          label: 'Pick & pop',
          players: [
            P(1, 18, 48, true),
            P(2, 93, 42),
            P(3, 96, 8),
            P(4, 70, 64),
            P(5, 38, 16),
          ],
          actions: [
            // 5 curves up from the block — bow right, then into the screen (no mid-path arrow)
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              showArrow: false,
              via: [
                { x: 50, y: 24 },
                { x: 42, y: 38 },
              ],
              to: { x: 26, y: 48 },
            },
            { kind: 'screen', fromPlayer: 5, forPlayer: 1, to: { x: 26, y: 48 }, screenAlign: 'sideline' },
            // 1 turns the corner and clears the screen first
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              showArrow: false,
              via: [{ x: 24, y: 50 }],
              to: { x: 34, y: 48 },
            },
            // once 1 is past the screen, continue to the nail as 5 pops
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 42, y: 46 }],
              to: { x: 50, y: 40 },
            },
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              parallel: true,
              via: [{ x: 16, y: 36 }],
              to: { x: 8, y: 32 }, // pop to the left low wing
            },
          ],
          caption: 'Same ball-screen action — 5 pops to the left low wing instead of rolling.',
        },
      ];
    case 'pinchPost':
      return [
        {
          index: 0,
          label: 'Pinch Post',
          players: [
            P(2, 4, 8), // left corner
            P(3, 8, 44), // left wing
            P(4, 38, 16), // left block
            P(5, 62, 16), // right block
            P(1, 50, 82, true), // logo with the ball
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              to: { x: 62, y: 40 }, // right elbow
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 5 },
          ],
          caption: '5 flashes to the right elbow — 1 hits the entry pass.',
        },
      ];
    case 'pistol':
      return [
        {
          index: 0,
          label: 'Pistol',
          players: [
            P(3, 8, 30), // low left wing
            P(4, 30, 64), // left slot
            P(2, 93, 42), // right wing
            P(5, 62, 16), // right block
            P(1, 10, 78, true), // deep left, closer to the left sideline
          ],
          actions: [
            // 3 steps in front of the left wing for the handoff
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'line',
              to: { x: 18, y: 44 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 3 },
            // 1 comes to 3 for the handoff
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              to: { x: 14, y: 48 },
            },
            { kind: 'pass', fromPlayer: 3, toPlayer: 1 },
            // 1 drives left-side to the basket off the handoff
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 22, y: 28 }],
              to: { x: 42, y: 12 },
            },
          ],
          caption: '3 steps in front of the wing — DHO to 1, who attacks the rim.',
        },
      ];
    case 'piston':
      return [
        {
          index: 0,
          label: 'Piston',
          players: [
            P(3, 8, 44), // left wing
            P(5, 38, 40), // left elbow
            P(4, 62, 40), // right elbow
            P(2, 93, 42), // right wing
            P(1, 50, 82, true), // logo with the ball
          ],
          actions: [
            // 5 and 4 step up into vertical screens
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 38, y: 48 },
            },
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 62, y: 48 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 3,
              to: { x: 38, y: 48 },
              screenAlign: 'sideline',
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 3,
              parallel: true,
              to: { x: 62, y: 48 },
              screenAlign: 'sideline',
            },
            // 3 Iversons across above the screens as 2 clears to the left corner
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              via: [{ x: 50, y: 56 }],
              to: { x: 93, y: 42 },
            },
            {
              kind: 'move',
              fromPlayer: 2,
              parallel: true,
              style: 'line',
              to: { x: 4, y: 8 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 3 },
          ],
          caption: '4 and 5 step up — 3 comes over the top as 2 clears, then the skip.',
        },
      ];
    case 'pitch':
      return [
        {
          index: 0,
          label: 'Pitch',
          players: [
            P(1, 50, 82, true), // logo with the ball
            P(2, 96, 8), // right corner
          ],
          actions: [
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 72, y: 48 }],
              to: { x: 62, y: 16 }, // right block
            },
            {
              kind: 'move',
              fromPlayer: 2,
              parallel: true,
              style: 'line',
              to: { x: 93, y: 42 }, // right wing
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
          ],
          caption: '1 attacks the right block as 2 lifts — then the pitch.',
        },
      ];
    case 'point':
      return [
        {
          index: 0,
          label: 'Point',
          players: [
            P(3, 8, 44), // left wing
            P(1, 30, 64, true), // left slot with the ball
            P(4, 70, 64), // right slot
            P(5, 38, 16), // left block
            P(2, 93, 42), // right wing
          ],
          actions: [
            // 4 screens above and slightly right of 5
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 44, y: 24 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 5,
              to: { x: 44, y: 24 },
              screenAlign: 'baseline',
            },
            // 5 comes off the right side of 4 to the right elbow
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              via: [{ x: 52, y: 22 }],
              to: { x: 62, y: 40 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 5 },
          ],
          caption: '4 pins for 5 — 5 flashes to the right elbow for the entry.',
        },
      ];
    case 'postCutting':
      return [
        {
          index: 0,
          label: 'First cutter',
          players: [
            P(5, 62, 16, true), // right block with the ball
            P(2, 93, 42), // right wing
            P(1, 70, 64), // right slot
            P(4, 30, 64), // left slot
            P(3, 8, 44), // left wing
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'line',
              showArrow: false,
              to: { x: 62, y: 40 }, // right elbow
            },
            {
              kind: 'move',
              fromPlayer: 1,
              parallel: true,
              style: 'line',
              to: { x: 93, y: 42 }, // right wing
            },
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'line',
              to: { x: 70, y: 64 }, // right slot
            },
            {
              kind: 'move',
              fromPlayer: 3,
              parallel: true,
              style: 'line',
              to: { x: 30, y: 64 }, // left slot
            },
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'line',
              to: { x: 38, y: 16 }, // left block
            },
          ],
          caption: '2 cuts elbow-to-block — 1, 4, and 3 fill behind.',
        },
        {
          index: 1,
          label: 'Second cutter',
          players: [
            P(5, 62, 16, true),
            P(2, 93, 42),
            P(1, 70, 64),
            P(4, 30, 64),
            P(3, 8, 44),
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'line',
              to: { x: 96, y: 8 }, // right corner
            },
            {
              kind: 'move',
              fromPlayer: 1,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 62, y: 40 }, // right elbow
            },
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'line',
              to: { x: 70, y: 64 }, // right slot
            },
            {
              kind: 'move',
              fromPlayer: 3,
              parallel: true,
              style: 'line',
              to: { x: 30, y: 64 }, // left slot
            },
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              to: { x: 38, y: 16 }, // left block
            },
          ],
          caption: '2 spaces to the corner — 1 cuts elbow-to-block as 4 and 3 fill.',
        },
        {
          index: 2,
          label: 'Third cutter',
          players: [
            P(5, 62, 16, true),
            P(2, 93, 42),
            P(1, 70, 64),
            P(4, 30, 64),
            P(3, 8, 44),
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'line',
              to: { x: 96, y: 8 }, // right corner
            },
            {
              kind: 'move',
              fromPlayer: 1,
              parallel: true,
              style: 'line',
              to: { x: 93, y: 42 }, // right wing
            },
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'line',
              to: { x: 38, y: 16 }, // left block
            },
            {
              kind: 'move',
              fromPlayer: 3,
              parallel: true,
              style: 'line',
              to: { x: 50, y: 70 }, // top
            },
          ],
          caption: '2 to the corner — 4 cuts to the block as 1 and 3 refill.',
        },
        {
          index: 3,
          label: 'Screen & cut',
          players: [
            P(5, 62, 16, true),
            P(2, 93, 42),
            P(1, 70, 64),
            P(4, 30, 64),
            P(3, 8, 44),
          ],
          actions: [
            // 2 screens 1's defender
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'line',
              showArrow: false,
              to: { x: 78, y: 58 },
            },
            {
              kind: 'screen',
              fromPlayer: 2,
              forPlayer: 1,
              to: { x: 78, y: 58 },
              screenAlign: 'sideline',
            },
            // 1 comes to the right wing around 2
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 88, y: 56 }],
              to: { x: 93, y: 42 },
            },
            // 2 continues to the left block as slots fill
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'line',
              to: { x: 38, y: 16 },
            },
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'line',
              to: { x: 70, y: 64 }, // right slot
            },
            {
              kind: 'move',
              fromPlayer: 3,
              parallel: true,
              style: 'line',
              to: { x: 30, y: 64 }, // left slot
            },
          ],
          caption: '2 screens for 1 to the wing, then cuts to the block as 4 and 3 fill.',
        },
      ];
    case 'power':
      return [
        {
          index: 0,
          label: 'Power',
          players: [
            P(3, 8, 44), // left wing
            P(1, 50, 82, true), // logo with the ball
            P(2, 93, 42), // right wing
            P(5, 38, 16), // left block
            P(4, 62, 16), // right block
          ],
          actions: [
            { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
            // 4 screens for 5
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 44, y: 18 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 5,
              to: { x: 44, y: 18 },
              screenAlign: 'sideline',
            },
            // 5 crosses above 4 to the right block
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              via: [{ x: 50, y: 28 }],
              to: { x: 62, y: 16 },
            },
          ],
          caption: '1 hits 2 — 4 cross-screens for 5 to the right block.',
        },
      ];
    case 'powerRam':
      return [
        {
          index: 0,
          label: 'Power Ram',
          players: [
            P(3, 8, 44), // left wing
            P(1, 50, 82), // logo
            P(2, 93, 42, true), // right wing with the ball
            P(5, 38, 16), // left block
            P(4, 62, 16), // right block
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              to: { x: 30, y: 64 }, // left slot
            },
            // 4 screens for 5 (same as Power)
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 44, y: 18 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 5,
              to: { x: 44, y: 18 },
              screenAlign: 'sideline',
            },
            // 5 rams above 4 into a ball screen on 2
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              showArrow: false,
              via: [
                { x: 50, y: 28 },
                { x: 70, y: 36 },
              ],
              to: { x: 82, y: 42 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 82, y: 42 },
              screenAlign: 'sideline',
            },
            // 2 attacks to the right elbow above 5 as 5 rolls
            {
              kind: 'dribble',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 78, y: 52 }],
              to: { x: 62, y: 40 },
            },
            {
              kind: 'move',
              fromPlayer: 5,
              parallel: true,
              style: 'line',
              to: { x: 55, y: 14 },
            },
          ],
          caption: '4 rams 5 into the ball screen — 2 turns the corner to the right elbow as 5 rolls.',
        },
      ];
    case 'ram':
      return [
        {
          index: 0,
          label: 'Ram',
          players: [
            P(3, 4, 8), // left corner
            P(4, 38, 40), // left elbow
            P(5, 62, 40), // right elbow
            P(1, 50, 82, true), // logo with the ball
            P(2, 96, 8), // right corner
          ],
          actions: [
            // 4 screens for 3
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 22, y: 28 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 3,
              to: { x: 22, y: 28 },
              screenAlign: 'sideline',
            },
            // 3 rams left around 4 into a ball screen for 1
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              showArrow: false,
              via: [{ x: 14, y: 40 }],
              to: { x: 38, y: 76 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 1,
              to: { x: 38, y: 76 },
              screenAlign: 'sideline',
            },
            // 1 attacks to the left wing left of 3's screen
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 28, y: 78 }],
              to: { x: 8, y: 44 },
            },
          ],
          caption: '4 rams 3 into the ball screen — 1 turns the corner to the left wing.',
        },
      ];
    case 'ramDouble':
      return [
        {
          index: 0,
          label: 'Ram Double',
          players: [
            P(3, 4, 8), // left corner
            P(4, 38, 40), // left elbow
            P(5, 62, 40), // right elbow
            P(1, 50, 82, true), // logo with the ball
            P(2, 96, 8), // right corner
          ],
          actions: [
            // 4 screens for 3
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 22, y: 28 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 3,
              to: { x: 22, y: 28 },
              screenAlign: 'baseline',
            },
            // 3 rams left around 4 into a ball screen for 1
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              showArrow: false,
              via: [{ x: 14, y: 40 }],
              to: { x: 38, y: 76 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 1,
              to: { x: 38, y: 76 },
              screenAlign: 'baseline',
            },
            // 4 trails only after 3 is set
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 28, y: 68 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 28, y: 68 },
              screenAlign: 'baseline',
            },
            // 1 attacks to the left wing left of the double
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 28, y: 78 }],
              to: { x: 8, y: 44 },
            },
          ],
          caption: 'Same ram — 4 trails behind 3 for the double ball screen.',
        },
      ];
    case 'reScreen':
      return [
        {
          index: 0,
          label: 'Re-Screen',
          players: [
            P(3, 4, 8), // left corner
            P(4, 30, 64), // left slot
            P(1, 93, 42, true), // right wing with the ball
            P(2, 96, 8), // right corner
            P(5, 62, 16), // right block
          ],
          actions: [
            // 4 screens for 3
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 18, y: 36 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 3,
              to: { x: 18, y: 36 },
              screenAlign: 'baseline',
            },
            // 3 comes left around 4 into the left slot
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              via: [{ x: 10, y: 40 }],
              to: { x: 30, y: 64 },
            },
            // Flipped: 3 screens for 4, short of 4's spot
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'line',
              showArrow: false,
              to: { x: 22, y: 44 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 4,
              to: { x: 22, y: 44 },
              screenAlign: 'baseline',
            },
            // 4 comes left around 3 into the left slot
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              via: [{ x: 12, y: 48 }],
              to: { x: 30, y: 64 },
            },
          ],
          caption: '4 pins for 3 to the slot — then they flip and re-screen.',
        },
      ];
    case 'reverseSeal':
      return [
        {
          index: 0,
          label: 'Reverse Seal',
          players: [
            P(3, 8, 44), // left wing
            P(4, 30, 64), // left slot
            P(1, 70, 64), // right slot
            P(2, 93, 42, true), // right wing with the ball
            P(5, 62, 16), // right block
            P(15, 66, 20, false, true), // 5's defender, closer and slightly right
          ],
          actions: [
            { kind: 'pass', fromPlayer: 2, toPlayer: 1 },
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              to: { x: 55, y: 10 }, // duck toward the basket
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 5 },
          ],
          caption: '2 reverses to 1 — 5 seals to the rim for the post entry.',
        },
      ];
    case 'rip':
      return [
        {
          index: 0,
          label: 'Rip',
          players: [
            P(2, 4, 8), // left corner
            P(4, 30, 64), // left slot
            P(1, 70, 64, true), // right slot with the ball
            P(3, 96, 8), // right corner
            P(5, 62, 16), // right block
          ],
          actions: [
            // 4 screens for 2
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 18, y: 36 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              to: { x: 18, y: 36 },
              screenAlign: 'baseline',
            },
            // 2 comes left around 4 into the left slot
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 10, y: 40 }],
              to: { x: 30, y: 64 },
            },
            // 5 screens for 4, closer and horizontal
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 28, y: 34 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 4,
              to: { x: 28, y: 34 },
              screenAlign: 'sideline',
            },
            // 4 rips to the right block below 5
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              via: [{ x: 42, y: 14 }],
              to: { x: 62, y: 16 },
            },
          ],
          caption: '4 pins for 2 — then 5 screens for 4’s rip to the block.',
        },
      ];
    case 'ripDouble':
      return [
        {
          index: 0,
          label: 'Rip Double',
          players: [
            P(2, 4, 8), // left corner
            P(4, 30, 64), // left slot
            P(1, 70, 64, true), // right slot with the ball
            P(3, 96, 8), // right corner
            P(5, 62, 16), // right block
          ],
          actions: [
            // 4 screens for 2
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 18, y: 36 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              to: { x: 18, y: 36 },
              screenAlign: 'baseline',
            },
            // 2 comes left around 4 into the left slot
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 10, y: 40 }],
              to: { x: 30, y: 64 },
            },
            // 5 screens for 4 — 3 trails behind along 5's path at the same time
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 28, y: 34 },
            },
            {
              kind: 'move',
              fromPlayer: 3,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 42, y: 26 }, // behind 5 along the path
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 4,
              to: { x: 28, y: 34 },
              screenAlign: 'sideline',
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 4,
              parallel: true,
              to: { x: 42, y: 26 },
              screenAlign: 'sideline',
            },
            // 4 rips to the right block below the double
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              via: [{ x: 42, y: 14 }],
              to: { x: 62, y: 16 },
            },
          ],
          caption: 'Same rip — 3 doubles behind 5 as 4 cuts to the block.',
        },
      ];
    case 'rocket':
      return [
        {
          index: 0,
          label: 'Rocket',
          players: [
            P(5, 38, 16), // left block
            P(2, 8, 44, true), // left wing with the ball
            P(4, 70, 64), // right slot
            P(3, 93, 42), // right wing
            P(1, 96, 8), // right corner
            P(15, 42, 20, false, true), // 5's defender
          ],
          actions: [
            // 5 sets a vertical ball screen — defender follows
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 22, y: 48 },
            },
            {
              kind: 'move',
              fromPlayer: 15,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 28, y: 48 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 22, y: 48 },
              screenAlign: 'sideline',
            },
            // 2 turns above the screen to the left slot — defender hedges
            {
              kind: 'dribble',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 24, y: 58 }],
              to: { x: 30, y: 64 },
            },
            {
              kind: 'move',
              fromPlayer: 15,
              parallel: true,
              style: 'line',
              to: { x: 32, y: 56 }, // hedge to cut off 2
            },
            { kind: 'pass', fromPlayer: 2, toPlayer: 4 },
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              to: { x: 48, y: 18 }, // roll toward the basket (shortened)
            },
            { kind: 'pass', fromPlayer: 4, toPlayer: 5 },
          ],
          caption: '2 comes off the screen, kicks to 4 — 5 rolls for the pocket pass.',
        },
      ];
    case 'rollReplace':
      return [
        {
          index: 0,
          label: 'Roll/Replace',
          players: [
            P(3, 4, 8), // left corner
            P(4, 30, 64), // left slot
            P(1, 72, 76, true), // deep right slot with the ball
            P(5, 62, 16), // right block
            P(2, 96, 8), // right corner
          ],
          actions: [
            // 4 sets a vertical screen for 1
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 52, y: 72 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 52, y: 72 },
              screenAlign: 'sideline',
            },
            // 1 comes above/around 4 into the left slot
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 52, y: 82 }],
              to: { x: 30, y: 64 },
            },
            // 4 rolls to the left block as 5 replaces to the right slot
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              to: { x: 38, y: 16 },
            },
            {
              kind: 'move',
              fromPlayer: 5,
              parallel: true,
              style: 'line',
              to: { x: 70, y: 64 },
            },
          ],
          caption: '4 screens for 1, rolls — 5 replaces into the right slot.',
        },
      ];
    case 'rollShortRoll':
      return [
        {
          index: 0,
          label: 'Roll/Short Roll',
          players: [
            P(3, 4, 8), // left corner
            P(4, 30, 64), // left slot
            P(1, 72, 76, true), // deep right slot with the ball
            P(5, 62, 16), // right block
            P(2, 96, 8), // right corner
          ],
          actions: [
            // 4 sets a vertical screen for 1 (same as Roll/Replace)
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 52, y: 72 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 52, y: 72 },
              screenAlign: 'sideline',
            },
            // 1 comes above/around 4 into the left slot
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 52, y: 82 }],
              to: { x: 30, y: 64 },
            },
            // 4 short-rolls left of the right elbow as 5 fills the left block
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              to: { x: 54, y: 40 },
            },
            {
              kind: 'move',
              fromPlayer: 5,
              parallel: true,
              style: 'line',
              to: { x: 38, y: 16 },
            },
          ],
          caption: 'Same ball screen — 4 short-rolls to the elbow as 5 fills the block.',
        },
      ];
    case 'rub':
      return [
        {
          index: 0,
          label: 'Rub',
          players: [
            P(3, 8, 44), // left wing
            P(4, 30, 64), // left slot
            P(1, 70, 64, true), // right slot with the ball
            P(2, 93, 42), // right wing
            P(5, 62, 16), // right block
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              to: { x: 62, y: 40 }, // right elbow
            },
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'line',
              to: { x: 38, y: 40 }, // left elbow
            },
            {
              kind: 'move',
              fromPlayer: 3,
              parallel: true,
              style: 'line',
              to: { x: 4, y: 8 }, // left corner
            },
          ],
          caption: '4 flashes the right elbow as 1 attacks left and 3 spaces to the corner.',
        },
      ];
    case 'rubDouble':
      return [
        {
          index: 0,
          label: 'Rub Double',
          players: [
            P(3, 8, 44), // left wing
            P(4, 30, 64), // left slot
            P(1, 70, 64), // right slot
            P(2, 93, 42, true), // right wing with the ball
            P(5, 62, 16), // right block
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              to: { x: 96, y: 8 }, // right corner
            },
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'line',
              to: { x: 78, y: 30 }, // between 5 and 2
            },
            {
              kind: 'dribble',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 84, y: 48 }],
              to: { x: 50, y: 40 }, // middle of the foul line
            },
          ],
          caption: '1 and 4 rub clear — 2 attacks middle off the double brush.',
        },
      ];
    case 'runner':
      return [
        {
          index: 0,
          label: 'Runner',
          players: [
            P(3, 8, 44), // left wing
            P(1, 50, 82, true), // logo with the ball
            P(2, 93, 42), // right wing
            P(4, 50, 40), // middle of the foul line
            P(5, 62, 16), // right block
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              via: [
                { x: 20, y: 8 },
                { x: 50, y: 8 },
                { x: 78, y: 10 },
              ],
              to: { x: 96, y: 8 }, // right corner, baseline below 5
            },
          ],
          caption: '3 runs the baseline under 5 into the right corner.',
        },
      ];
    case 'scissor':
      return [
        {
          index: 0,
          label: 'Scissor',
          players: [
            P(3, 8, 44), // left wing
            P(1, 50, 70), // top
            P(2, 93, 42), // right wing
            P(4, 38, 16), // left block
            P(5, 62, 40, true), // right elbow with the ball
          ],
          actions: [
            // 1 loops right of 5 toward the right block for a handoff look
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 74, y: 48 }],
              to: { x: 68, y: 22 },
            },
            // 2 comes above 5 into the gap above 4 and 5
            {
              kind: 'move',
              fromPlayer: 2,
              parallel: true,
              style: 'arc',
              via: [{ x: 70, y: 48 }],
              to: { x: 50, y: 34 },
            },
          ],
          caption: '1 and 2 scissor off 5 looking for the handoff.',
        },
      ];
    case 'shallowCut':
      return [
        {
          index: 0,
          label: 'Shallow to corner',
          players: [
            P(3, 8, 44), // left wing
            P(4, 30, 64), // left slot
            P(1, 70, 64), // right slot
            P(2, 93, 42, true), // right wing with the ball
            P(5, 62, 16), // right block
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              to: { x: 96, y: 8 }, // right corner
            },
          ],
          caption: '1 shallow-cuts to the right corner.',
        },
        {
          index: 1,
          label: 'Shallow to wing',
          players: [
            P(3, 4, 8), // left corner
            P(4, 30, 64, true), // left slot with the ball
            P(1, 70, 64), // right slot
            P(2, 93, 42), // right wing
            P(5, 62, 16), // right block
          ],
          actions: [
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              to: { x: 8, y: 44 }, // left wing
            },
          ],
          caption: '1 shallow-cuts across to the left wing.',
        },
      ];
    case 'shortRoll':
      return [
        {
          index: 0,
          label: 'Short Roll',
          players: [
            P(3, 4, 8), // left corner
            P(1, 40, 70, true), // high left slot with the ball
            P(4, 74, 66), // right slot, closer to the three-point line
            P(5, 62, 16), // right block
            P(2, 96, 8), // right corner
          ],
          actions: [
            // 4 sets a screen for 1
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 52, y: 68 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 52, y: 68 },
              screenAlign: 'sideline',
            },
            // 1 comes above/around 4 into the right slot
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 52, y: 78 }],
              to: { x: 70, y: 64 },
            },
            // 4 short-rolls above the foul line
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              to: { x: 50, y: 50 },
            },
          ],
          caption: '4 screens for 1 — then short-rolls above the foul line.',
        },
      ];
    case 'shuffleBadger':
      return [
        {
          index: 0,
          label: 'Above',
          players: [
            P(3, 8, 44, true), // left wing with the ball
            P(4, 30, 64), // left slot
            P(1, 70, 64), // right slot
            P(2, 93, 42), // right wing
            P(5, 62, 16), // right block
          ],
          actions: [
            // 5 steps up into a horizontal screen for 2
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 78, y: 28 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 78, y: 28 },
              screenAlign: 'baseline',
            },
            // 2 cuts to the left block above/around 5's screen
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 86, y: 40 },
                { x: 70, y: 40 },
                { x: 52, y: 28 },
              ],
              to: { x: 38, y: 16 },
            },
          ],
          caption: '5 screens for 2 — 2 shuffle-cuts above to the left block.',
        },
        {
          index: 1,
          label: 'Below',
          players: [
            P(3, 8, 44, true), // left wing with the ball
            P(4, 30, 64), // left slot
            P(1, 70, 64), // right slot
            P(2, 93, 42), // right wing
            P(5, 62, 16), // right block
          ],
          actions: [
            // 5 steps up into a horizontal screen for 2
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 78, y: 28 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 78, y: 28 },
              screenAlign: 'baseline',
            },
            // 2 cuts to the left block below/around 5's screen
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 86, y: 24 },
                { x: 70, y: 12 },
                { x: 52, y: 10 },
              ],
              to: { x: 38, y: 16 },
            },
          ],
          caption: '5 screens for 2 — 2 shuffle-cuts below to the left block.',
        },
      ];
    case 'slash':
      return [
        {
          index: 0,
          label: 'Slash',
          players: [
            P(3, 4, 8), // left corner
            P(1, 8, 44, true), // left wing with the ball
            P(4, 70, 64), // right slot
            P(2, 93, 42), // right wing
            P(12, 72, 40, false, true), // 2's defender in help, right of the right elbow
            P(5, 38, 16), // left block
          ],
          actions: [
            // 2 cuts to the middle of the lane above/around their defender
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [
                { x: 84, y: 52 },
                { x: 68, y: 52 },
                { x: 56, y: 42 },
              ],
              to: { x: 50, y: 32 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
          ],
          caption: '2 cuts above help into the lane — 1 hits 2.',
        },
      ];
    case 'slice':
      return [
        {
          index: 0,
          label: 'Slice',
          players: [
            P(2, 4, 8), // left corner
            P(5, 8, 44), // left wing
            P(4, 38, 16), // left block
            P(3, 96, 8), // right corner
            P(1, 93, 42, true), // right wing with the ball
          ],
          actions: [
            // 2 slices to the top below/around 4
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [
                { x: 28, y: 8 },
                { x: 48, y: 12 },
                { x: 52, y: 36 },
              ],
              to: { x: 50, y: 68 },
            },
          ],
          caption: '2 slices below 4 up to the top of the key.',
        },
      ];
    case 'slide':
      return [
        {
          index: 0,
          label: 'Slide',
          players: [
            P(2, 4, 8), // left corner
            P(5, 62, 16), // right block
            P(4, 96, 8), // right corner
            P(3, 93, 42), // right wing
            P(1, 50, 82, true), // logo with the ball
          ],
          actions: [
            // 3 slides to the top
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              via: [{ x: 78, y: 58 }],
              to: { x: 50, y: 68 },
            },
            // 1 slides to the right slot
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'line',
              to: { x: 70, y: 64 },
            },
            // 3 continues to the left wing
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              via: [{ x: 28, y: 64 }],
              to: { x: 8, y: 44 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 3 },
          ],
          caption: '3 slides across the top to the left wing — 1 fills the right slot and hits 3.',
        },
      ];
    case 'slip':
      return [
        {
          index: 0,
          label: 'Slip',
          players: [
            P(1, 4, 8), // left corner
            P(3, 8, 44), // left wing
            P(4, 30, 64), // left slot
            P(5, 62, 16), // right block
            P(15, 68, 20, false, true), // 5's defender
            P(2, 93, 42, true), // right wing with the ball
            P(12, 86, 40, false, true), // 2's defender
          ],
          actions: [
            // 5 steps into a (fake) ball screen for 2
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 80, y: 46 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 80, y: 46 },
              screenAlign: 'sideline',
            },
            // 5's defender hedges the ball screen
            {
              kind: 'move',
              fromPlayer: 15,
              style: 'arc',
              parallel: true,
              via: [{ x: 74, y: 36 }],
              to: { x: 84, y: 50 },
            },
            // 5 slips/rolls toward the basket
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              via: [{ x: 62, y: 32 }],
              to: { x: 50, y: 18 },
            },
            { kind: 'pass', fromPlayer: 2, toPlayer: 5 },
          ],
          caption: '5 fakes the ball screen, slips to the rim as the defender hedges — 2 hits 5.',
        },
        {
          index: 1,
          label: 'Trail',
          players: [
            P(2, 8, 44, true), // left wing with the ball
            P(5, 38, 16), // left block
            P(1, 30, 64), // left slot
            P(4, 70, 64), // right slot
            P(3, 93, 42), // right wing
          ],
          actions: [
            // 4 and 1 take longer trails into screens for 3
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              showArrow: false,
              via: [{ x: 78, y: 56 }],
              to: { x: 84, y: 50 },
            },
            {
              kind: 'move',
              fromPlayer: 1,
              parallel: true,
              style: 'arc',
              showArrow: false,
              via: [{ x: 48, y: 68 }],
              to: { x: 66, y: 60 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 3,
              to: { x: 84, y: 50 },
              screenAlign: 'sideline',
            },
            {
              kind: 'screen',
              fromPlayer: 1,
              forPlayer: 3,
              parallel: true,
              to: { x: 66, y: 60 },
              screenAlign: 'sideline',
            },
            // 3 comes above/around 1 and 4 to the top
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              parallel: true,
              via: [
                { x: 90, y: 52 },
                { x: 82, y: 62 },
                { x: 72, y: 72 },
              ],
              to: { x: 50, y: 68 },
            },
            // 4 cuts to the basket
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              via: [{ x: 68, y: 36 }],
              to: { x: 50, y: 18 },
            },
          ],
          caption: '1 and 4 trail-screen for 3 — 3 comes over the top as 4 slips to the rim.',
        },
      ];
    case 'slotScreen':
      return [
        {
          index: 0,
          label: 'Left',
          players: [
            P(3, 8, 44), // left wing
            P(5, 38, 16), // left block
            P(1, 30, 64, true), // left slot with the ball
            P(4, 70, 64), // right slot
            P(2, 93, 42), // right wing
          ],
          actions: [
            // 3 drops to the left corner
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'line',
              to: { x: 4, y: 8 },
            },
            // 5 sets a left ball screen for 1
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 24, y: 54 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 1,
              to: { x: 24, y: 54 },
              screenAlign: 'sideline',
            },
            // 1 comes left around 5 to the left wing
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              via: [
                { x: 18, y: 62 },
                { x: 12, y: 56 },
              ],
              to: { x: 8, y: 44 },
            },
          ],
          caption: '3 clears to the corner — 5 screens left for 1 into the left wing.',
        },
        {
          index: 1,
          label: 'Right',
          players: [
            P(3, 8, 44), // left wing
            P(5, 38, 16), // left block
            P(1, 30, 64, true), // left slot with the ball
            P(4, 70, 64), // right slot
            P(2, 93, 42), // right wing
          ],
          actions: [
            // 2 drops to the right corner as 4 fills the right wing
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'line',
              to: { x: 96, y: 8 },
            },
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'line',
              to: { x: 93, y: 42 },
            },
            // 5 sets a right ball screen for 1
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 36, y: 54 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 1,
              to: { x: 36, y: 54 },
              screenAlign: 'sideline',
            },
            // 1 comes right around 5 toward the middle
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              via: [
                { x: 42, y: 62 },
                { x: 48, y: 56 },
              ],
              to: { x: 50, y: 44 },
            },
          ],
          caption: '2 clears and 4 fills — 5 screens right for 1 into the middle.',
        },
      ];
    case 'snap':
      return [
        {
          index: 0,
          label: 'Snap',
          players: [
            P(1, 6, 52, true), // deep left wing with the ball
            P(4, 38, 16), // left block
            P(2, 44, 10), // under the basket, slightly left
            P(3, 93, 42), // right wing
            P(5, 96, 8), // right corner
          ],
          actions: [
            // 2 wraps left of 4, then curls to the right block
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              via: [
                { x: 30, y: 10 },
                { x: 24, y: 22 },
                { x: 32, y: 32 },
                { x: 50, y: 30 },
                { x: 60, y: 22 },
              ],
              to: { x: 62, y: 16 },
            },
            // 4 steps slightly toward 1
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              to: { x: 28, y: 26 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 4 },
          ],
          caption: '2 curls above 4 to the right block — 4 steps to 1 for the catch.',
        },
      ];
    case 'stack':
      return [
        {
          index: 0,
          label: 'Stack',
          players: [
            P(4, 38, 16), // left block
            P(5, 38, 24), // stacked directly above 4, tight
            P(3, 8, 44), // left wing
            P(2, 93, 42), // right wing
            P(1, 50, 82, true), // logo with the ball
          ],
          actions: [],
          caption: '4 and 5 stacked on the left block — 1 at the logo.',
        },
        {
          index: 1,
          label: 'Top',
          players: [
            P(1, 50, 78, true), // top, just above the stack with the ball
            P(3, 4, 8), // left corner
            P(2, 96, 8), // right corner
            P(4, 50, 52), // stacked below 5 (same 8-unit gap)
            P(5, 50, 60), // lowered stack, 5 still above 4
          ],
          actions: [],
          caption: '4 and 5 stack at the top of the 3 — corners deep, 1 with the ball.',
        },
      ];
    case 'stagger':
      return [
        {
          index: 0,
          label: 'Stagger',
          players: [P(1, 50, 78, true), P(2, 22, 22), P(3, 78, 40), P(4, 35, 38), P(5, 48, 52)],
          actions: [
            { kind: 'screen', fromPlayer: 4, forPlayer: 2, to: { x: 32, y: 32 } },
            { kind: 'screen', fromPlayer: 5, forPlayer: 2, to: { x: 42, y: 48 } },
            { kind: 'move', fromPlayer: 2, to: { x: 55, y: 62 } },
            { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
          ],
          caption: 'Two staggered screens for a cutter coming to the ball.',
        },
      ];
    case 'staggerScreen':
      return [
        {
          index: 0,
          label: 'Stagger Screen',
          players: [
            P(1, 8, 44, true), // left wing with the ball
            P(5, 38, 16), // left block
            P(2, 30, 64), // left slot
            P(4, 70, 64), // right slot
            P(3, 93, 42), // right wing
          ],
          actions: [
            // 4 and 2 trail into screens for 3 (same paths as Slip frame 2's 4 and 1)
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              showArrow: false,
              via: [{ x: 78, y: 56 }],
              to: { x: 84, y: 50 },
            },
            {
              kind: 'move',
              fromPlayer: 2,
              parallel: true,
              style: 'arc',
              showArrow: false,
              via: [{ x: 48, y: 68 }],
              to: { x: 66, y: 60 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 3,
              to: { x: 84, y: 50 },
              screenAlign: 'sideline',
            },
            {
              kind: 'screen',
              fromPlayer: 2,
              forPlayer: 3,
              parallel: true,
              to: { x: 66, y: 60 },
              screenAlign: 'sideline',
            },
            // 3 comes above/around 2 and 4 to the top
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              parallel: true,
              via: [
                { x: 90, y: 52 },
                { x: 82, y: 62 },
                { x: 72, y: 72 },
              ],
              to: { x: 50, y: 68 },
            },
          ],
          caption: '2 and 4 stagger-screen for 3 — 3 comes over the top.',
        },
      ];
    case 'staggerWheel':
      return [
        {
          index: 0,
          label: 'Stagger Wheel',
          players: [
            P(3, 4, 8), // left corner
            P(4, 38, 60), // high left elbow, closer to the 3
            P(5, 62, 60), // high right elbow, closer to the 3
            P(1, 50, 82, true), // logo with the ball
            P(2, 96, 8), // right corner
          ],
          actions: [
            // 4 and 5 trail into screens below the 3, tight to 3's arc path
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              showArrow: false,
              via: [
                { x: 28, y: 52 },
                { x: 18, y: 44 },
              ],
              to: { x: 14, y: 38 },
            },
            {
              kind: 'move',
              fromPlayer: 5,
              parallel: true,
              style: 'arc',
              showArrow: false,
              via: [
                { x: 50, y: 52 },
                { x: 36, y: 50 },
              ],
              to: { x: 22, y: 50 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 3,
              to: { x: 14, y: 38 },
              screenAlign: 'baseline',
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 3,
              parallel: true,
              to: { x: 22, y: 50 },
              screenAlign: 'baseline',
            },
            // 1 relocates toward the right wing
            {
              kind: 'move',
              fromPlayer: 1,
              parallel: true,
              style: 'arc',
              via: [{ x: 68, y: 72 }],
              to: { x: 82, y: 52 },
            },
            // 3 wheels above/around, angled toward the left sideline into the left slot
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              parallel: true,
              via: [
                { x: 8, y: 22 },
                { x: 10, y: 42 },
                { x: 18, y: 56 },
              ],
              to: { x: 30, y: 64 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 3 },
            // 4 and 5 trail again into baseline screens for 2 (flipped ends, tighter)
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              showArrow: false,
              via: [
                { x: 34, y: 34 },
                { x: 40, y: 20 },
              ],
              to: { x: 46, y: 12 },
            },
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'arc',
              showArrow: false,
              via: [
                { x: 30, y: 28 },
                { x: 48, y: 18 },
              ],
              to: { x: 60, y: 14 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 46, y: 12 },
              screenAlign: 'sideline',
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              parallel: true,
              to: { x: 60, y: 14 },
              screenAlign: 'sideline',
            },
            // 2 cuts to the left high corner below the baseline screens
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 82, y: 8 },
                { x: 55, y: 6 },
                { x: 28, y: 8 },
              ],
              to: { x: 6, y: 18 },
            },
            { kind: 'pass', fromPlayer: 3, toPlayer: 2 },
            // 4 and 5 lift toward 1 and set staggered screens
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              showArrow: false,
              via: [
                { x: 68, y: 24 },
                { x: 74, y: 30 },
              ],
              to: { x: 78, y: 34 },
            },
            {
              kind: 'move',
              fromPlayer: 5,
              parallel: true,
              style: 'arc',
              showArrow: false,
              via: [
                { x: 56, y: 18 },
                { x: 64, y: 20 },
              ],
              to: { x: 68, y: 22 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 78, y: 34 },
              screenAlign: 'baseline',
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 1,
              parallel: true,
              to: { x: 68, y: 22 },
              screenAlign: 'baseline',
            },
            // 3 fills to the top, 2 lifts to the left wing
            {
              kind: 'move',
              fromPlayer: 3,
              parallel: true,
              style: 'arc',
              via: [{ x: 40, y: 68 }],
              to: { x: 50, y: 68 },
            },
            {
              kind: 'move',
              fromPlayer: 2,
              parallel: true,
              style: 'line',
              to: { x: 8, y: 44 },
            },
            // 1 cuts to the left corner below 4 and 5's screens
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              via: [
                { x: 84, y: 28 },
                { x: 70, y: 14 },
                { x: 40, y: 8 },
                { x: 18, y: 6 },
              ],
              to: { x: 4, y: 8 },
            },
          ],
          caption: 'Stagger wheel continues — 4/5 screen for 1 to the left corner as 3 and 2 fill.',
        },
      ];
    case 'stepUp':
      return [
        {
          index: 0,
          label: 'Step-Up',
          players: [
            P(4, 4, 8), // left corner
            P(3, 8, 44), // left wing
            P(1, 50, 68), // top of the 3
            P(2, 93, 42, true), // right wing with the ball
            P(5, 62, 16), // right block
          ],
          actions: [
            // 5 steps up into a horizontal ball screen (back to the baseline)
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 84, y: 30 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 84, y: 30 },
              screenAlign: 'baseline',
            },
            // 2 drives baseline below/around 5
            {
              kind: 'dribble',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 90, y: 28 },
                { x: 84, y: 18 },
              ],
              to: { x: 70, y: 14 },
            },
            // 5 rolls on a curve angled toward half court, then to the basket
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              via: [
                { x: 72, y: 40 },
                { x: 58, y: 36 },
              ],
              to: { x: 50, y: 18 },
            },
          ],
          caption: '5 steps up flat — 2 turns baseline below the screen as 5 rolls.',
        },
      ];
    case 'sts':
      return [
        {
          index: 0,
          label: 'STS',
          players: [
            P(1, 50, 82, true), // logo with the ball
            P(3, 38, 40), // left elbow
            P(5, 62, 40), // right elbow
            P(2, 38, 16), // left block
            P(4, 62, 16), // right block
          ],
          actions: [
            // 1 fills the left wing
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 28, y: 70 }],
              to: { x: 8, y: 44 },
            },
            // 2 sets a horizontal screen for 5 (closer to 5)
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'line',
              showArrow: false,
              to: { x: 56, y: 34 },
            },
            {
              kind: 'screen',
              fromPlayer: 2,
              forPlayer: 5,
              to: { x: 56, y: 34 },
              screenAlign: 'baseline',
            },
            // 5 cuts to the left block below 2's screen
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              parallel: true,
              via: [
                { x: 58, y: 24 },
                { x: 48, y: 12 },
              ],
              to: { x: 38, y: 16 },
            },
            // 3 screens the screener (horizontal) for 2 — closer to 2
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'line',
              showArrow: false,
              to: { x: 50, y: 42 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 2,
              to: { x: 50, y: 42 },
              screenAlign: 'baseline',
            },
            // 2 pops to the left slot above 3's screen
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 52, y: 52 },
                { x: 40, y: 60 },
              ],
              to: { x: 30, y: 64 },
            },
          ],
          caption: '2 screens for 5, then 3 screens for 2 — STS into the left slot.',
        },
      ];
    case 'tandemDouble':
      return [
        {
          index: 0,
          label: 'Tandem Double',
          players: [
            P(3, 4, 8), // left corner
            P(4, 8, 44), // left wing
            P(5, 30, 64), // left slot
            P(1, 72, 76, true), // deep right slot with the ball
            P(2, 96, 8), // right corner
          ],
          actions: [
            // 5 sets a vertical ball screen for 1
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 62, y: 72 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 1,
              to: { x: 62, y: 72 },
              screenAlign: 'sideline',
            },
            // 1 comes above 5 to left of the top
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              via: [
                { x: 68, y: 82 },
                { x: 52, y: 78 },
              ],
              to: { x: 40, y: 70 },
            },
            // 5 rolls to the right elbow
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              via: [{ x: 64, y: 56 }],
              to: { x: 62, y: 40 },
            },
          ],
          caption: '5 screens for 1 — 1 comes over the top left as 5 rolls to the right elbow.',
        },
      ];
    case 'tandemSingle':
      return [
        {
          index: 0,
          label: 'Tandem Single',
          players: [
            P(3, 4, 8), // left corner
            P(4, 8, 44), // left wing
            P(1, 28, 76, true), // deep left slot with the ball
            P(5, 70, 64), // right slot
            P(2, 96, 8), // right corner
          ],
          actions: [
            // 5 sets a vertical ball screen for 1
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 38, y: 72 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 1,
              to: { x: 38, y: 72 },
              screenAlign: 'sideline',
            },
            // 1 comes above 5 to right of the top
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              via: [
                { x: 32, y: 82 },
                { x: 48, y: 78 },
              ],
              to: { x: 60, y: 70 },
            },
            // 5 rolls to the left elbow
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              via: [{ x: 36, y: 56 }],
              to: { x: 38, y: 40 },
            },
          ],
          caption: '5 screens for 1 — 1 comes over the top right as 5 rolls to the left elbow.',
        },
      ];
    case 'throwBack':
      return [
        {
          index: 0,
          label: 'Throw Back',
          players: [
            P(2, 8, 44, true), // left wing with the ball
            P(5, 38, 40), // left elbow
            P(4, 70, 64), // right slot
            P(3, 93, 42), // right wing
            P(1, 38, 16), // left block
          ],
          actions: [
            // 5 sets a vertical ball screen for 2
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 18, y: 48 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 18, y: 48 },
              screenAlign: 'sideline',
            },
            // 2 comes above 5 into the left slot
            {
              kind: 'dribble',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 14, y: 56 },
                { x: 22, y: 62 },
              ],
              to: { x: 30, y: 64 },
            },
            // 1 fills the left wing
            {
              kind: 'move',
              fromPlayer: 1,
              parallel: true,
              style: 'line',
              to: { x: 8, y: 44 },
            },
            // 5 rolls as 2 throws back to 1
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              via: [{ x: 28, y: 32 }],
              to: { x: 38, y: 16 },
            },
            { kind: 'pass', fromPlayer: 2, toPlayer: 1, parallel: true },
            { kind: 'pass', fromPlayer: 1, toPlayer: 5 },
          ],
          caption: '5 screens for 2 — 2 comes over the top, throws back to 1 as 5 rolls.',
        },
      ];
    case 'thunder':
      return [
        {
          index: 0,
          label: 'Thunder',
          players: [
            P(2, 4, 8), // left corner
            P(1, 28, 76), // deep left slot
            P(3, 70, 64), // right slot
            P(4, 62, 16), // right block
            P(5, 93, 42), // right wing
          ],
          actions: [
            // 3 sets a horizontal screen close to 4
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              showArrow: false,
              via: [{ x: 68, y: 40 }],
              to: { x: 62, y: 28 },
            },
            {
              kind: 'screen',
              fromPlayer: 3,
              forPlayer: 4,
              to: { x: 62, y: 28 },
              screenAlign: 'baseline',
            },
            // 4 cuts around 3 on the right, then to the left elbow
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              parallel: true,
              via: [
                { x: 68, y: 22 },
                { x: 70, y: 36 },
                { x: 56, y: 44 },
              ],
              to: { x: 38, y: 40 },
            },
          ],
          caption: '3 screens for 4 — 4 comes above to the left elbow.',
        },
      ];
    case 'tops':
      return [
        {
          index: 0,
          label: 'Tops',
          players: [
            P(3, 8, 44), // left wing
            P(4, 30, 64), // left slot
            P(1, 70, 64), // right slot
            P(5, 62, 16), // right block
            P(2, 93, 42, true), // right wing with the ball
          ],
          actions: [
            // 4 slides to the right of the left elbow
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              to: { x: 46, y: 40 },
            },
            // 1 sets a close horizontal screen for 4
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              showArrow: false,
              via: [{ x: 58, y: 52 }],
              to: { x: 50, y: 44 },
            },
            {
              kind: 'screen',
              fromPlayer: 1,
              forPlayer: 4,
              to: { x: 50, y: 44 },
              screenAlign: 'baseline',
            },
            // 4 comes to the top around/left of 1's screen
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              parallel: true,
              via: [
                { x: 42, y: 50 },
                { x: 44, y: 62 },
              ],
              to: { x: 50, y: 68 },
            },
            { kind: 'pass', fromPlayer: 2, toPlayer: 4 },
            { kind: 'pass', fromPlayer: 4, toPlayer: 3 },
            // 1 resets a horizontal screen for 4 slightly left
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              showArrow: false,
              to: { x: 42, y: 48 },
            },
            {
              kind: 'screen',
              fromPlayer: 1,
              forPlayer: 4,
              to: { x: 42, y: 48 },
              screenAlign: 'baseline',
            },
            // 4 cuts to the left block around/left of 1
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              parallel: true,
              via: [
                { x: 36, y: 58 },
                { x: 30, y: 40 },
                { x: 34, y: 24 },
              ],
              to: { x: 38, y: 16 },
            },
            // 5 lifts to the right slot, 1 fills the left slot
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              via: [{ x: 70, y: 40 }],
              to: { x: 70, y: 64 },
            },
            {
              kind: 'move',
              fromPlayer: 1,
              parallel: true,
              style: 'arc',
              via: [{ x: 34, y: 56 }],
              to: { x: 30, y: 64 },
            },
          ],
          caption: '1 screens 4 to the top, then again to the left block as 5 and 1 fill.',
        },
      ];
    case 'twirl':
      return [
        {
          index: 0,
          label: 'Twirl',
          players: [
            P(3, 4, 8), // left corner
            P(4, 30, 64), // left slot
            P(1, 70, 64, true), // right slot with the ball
            P(2, 96, 8), // right corner
            P(5, 62, 16), // right block
          ],
          actions: [
            // 4 sets a horizontal screen for 3 (closer to 3)
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              showArrow: false,
              via: [{ x: 20, y: 40 }],
              to: { x: 14, y: 22 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 3,
              to: { x: 14, y: 22 },
              screenAlign: 'baseline',
            },
            // 3 twirls to the left block above/around 4
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              parallel: true,
              via: [
                { x: 8, y: 20 },
                { x: 16, y: 34 },
                { x: 30, y: 28 },
              ],
              to: { x: 38, y: 16 },
            },
            // 4 pops to the left wing
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              via: [{ x: 10, y: 34 }],
              to: { x: 8, y: 44 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 4 },
          ],
          caption: '4 screens for 3’s twirl to the block — then pops to the wing for the catch.',
        },
      ];
    case 'twist':
      return [
        {
          index: 0,
          label: 'Twist',
          players: [
            P(3, 4, 8), // left corner
            P(2, 96, 8), // right corner
            P(5, 38, 40), // left elbow
            P(4, 62, 40), // right elbow
            P(1, 50, 82, true), // logo with the ball
          ],
          actions: [
            // 5 sets a left ball screen for 1
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 40, y: 74 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 1,
              to: { x: 40, y: 74 },
              screenAlign: 'sideline',
            },
            // 1 comes left around 5 between the left slot and left wing
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              via: [
                { x: 36, y: 82 },
                { x: 26, y: 70 },
              ],
              to: { x: 20, y: 54 },
            },
            // 5 rolls the opposite curve to the left block
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              via: [
                { x: 50, y: 62 },
                { x: 48, y: 36 },
              ],
              to: { x: 38, y: 16 },
            },
            // 4 sets a right vertical ball screen for 1
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              showArrow: false,
              via: [{ x: 48, y: 48 }],
              to: { x: 30, y: 56 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 30, y: 56 },
              screenAlign: 'sideline',
            },
            // 1 comes above 4 into the right slot
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              via: [
                { x: 34, y: 66 },
                { x: 50, y: 70 },
              ],
              to: { x: 70, y: 64 },
            },
            // 4 pops to the left wing, 5 crosses to the right block
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              via: [{ x: 18, y: 48 }],
              to: { x: 8, y: 44 },
            },
            {
              kind: 'move',
              fromPlayer: 5,
              parallel: true,
              style: 'arc',
              via: [{ x: 50, y: 14 }],
              to: { x: 62, y: 16 },
            },
          ],
          caption: '5 screens left, then 4 screens right — 1 twists over the top to the right slot.',
        },
      ];
    case 'twoManAction':
      return [
        {
          index: 0,
          label: 'Two Man Action',
          players: [
            P(1, 8, 44, true), // left wing with the ball
            P(5, 38, 16), // left block
            P(4, 70, 64), // right slot
            P(3, 93, 42), // right wing
            P(2, 96, 8), // right corner
          ],
          actions: [
            // 5 sets a right vertical ball screen for 1
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 22, y: 48 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 1,
              to: { x: 22, y: 48 },
              screenAlign: 'sideline',
            },
            // 1 comes above 5 into the left slot
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              via: [
                { x: 20, y: 58 },
                { x: 26, y: 64 },
              ],
              to: { x: 30, y: 64 },
            },
          ],
          caption: '5 screens right for 1 — 1 comes over the top into the left slot.',
        },
      ];
    case 'spain':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 38, 16), // left block — back screener
            P(2, 8, 44, true), // left wing, a step behind the 3
            P(3, 93, 42), // right wing
            P(4, 70, 64), // right slot
            P(5, 34, 40), // left elbow
          ],
          actions: [],
          caption: '2 on the left wing — 5 at the left elbow, 1 on the left block.',
        },
        {
          index: 1,
          label: 'Spain PNR',
          players: [
            P(1, 38, 16),
            P(2, 8, 44, true),
            P(3, 93, 42),
            P(4, 70, 64),
            P(5, 34, 40),
          ],
          actions: [
            // 5 steps into a ball screen on 2's right
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              showArrow: false,
              via: [{ x: 40, y: 44 }],
              to: { x: 26, y: 48 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 26, y: 48 },
              screenAlign: 'sideline',
            },
            // 2 curves right around 5's screen toward the middle of the foul line
            {
              kind: 'dribble',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 16, y: 48 },
                { x: 28, y: 54 },
                { x: 40, y: 48 },
              ],
              to: { x: 46, y: 42 },
            },
            // 1 sets the back screen as 2 turns the corner
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              parallel: true,
              showArrow: false,
              to: { x: 26, y: 38 },
            },
            // back screen lands first…
            {
              kind: 'screen',
              fromPlayer: 1,
              forPlayer: 5,
              to: { x: 26, y: 38 },
              screenAlign: 'sideline',
            },
            // …then 5 rolls to the rim left of 1
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              via: [
                { x: 22, y: 34 },
                { x: 32, y: 22 },
              ],
              to: { x: 40, y: 12 },
            },
          ],
          caption: '5 screens for 2 — as 2 clears, 1 back-screens and 5 rolls left of 1.',
        },
      ];
    case 'ucla':
      return [
        {
          index: 0,
          label: 'UCLA',
          players: [
            P(3, 8, 44), // left wing
            P(4, 30, 64), // left slot
            P(1, 70, 64), // right slot
            P(5, 62, 16), // right block
            P(2, 93, 42, true), // right wing with the ball
          ],
          actions: [
            // 5 steps to the right elbow into a horizontal screen for 1
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'line',
              showArrow: false,
              to: { x: 62, y: 40 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 1,
              to: { x: 62, y: 40 },
              screenAlign: 'baseline',
            },
            // 1 cuts to the right block around/right of 5
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              via: [
                { x: 72, y: 56 },
                { x: 70, y: 36 },
                { x: 66, y: 22 },
              ],
              to: { x: 62, y: 16 },
            },
          ],
          caption: '5 screens at the right elbow — 1 UCLA-cuts right to the right block.',
        },
      ];
    case 'valpo':
      return [
        {
          index: 0,
          label: 'Valpo',
          players: [
            P(2, 6, 72), // high deep left wing
            P(3, 94, 72), // high deep right wing
            P(1, 50, 82, true), // logo with the ball
            P(4, 62, 40), // right elbow
            P(5, 38, 16), // left block
          ],
          actions: [
            { kind: 'pass', fromPlayer: 1, toPlayer: 4 },
            // 3 fills down to the right wing
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'line',
              to: { x: 93, y: 42 },
            },
            { kind: 'pass', fromPlayer: 4, toPlayer: 3 },
          ],
          caption: '1 hits 4 — 3 fills the right wing and gets the swing.',
        },
      ];
    case 'veer':
      return [
        {
          index: 0,
          label: 'Veer',
          players: [
            P(1, 50, 82, true), // logo with the ball
            P(3, 4, 8), // left corner
            P(5, 62, 16), // right block
            P(4, 93, 42), // right wing
            P(2, 96, 8), // right corner
          ],
          actions: [
            // 5 lifts to the top, then screens for 3
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              showArrow: false,
              via: [
                { x: 50, y: 40 },
                { x: 50, y: 68 },
                { x: 30, y: 48 },
              ],
              to: { x: 18, y: 30 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 3,
              to: { x: 18, y: 30 },
              screenAlign: 'baseline',
            },
            // 1 fills the right slot
            {
              kind: 'dribble',
              fromPlayer: 1,
              parallel: true,
              style: 'arc',
              via: [{ x: 62, y: 74 }],
              to: { x: 70, y: 64 },
            },
            // 3 cuts to the left wing — left sideline angle, tight around 5
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              parallel: true,
              via: [
                { x: 6, y: 18 },
                { x: 10, y: 32 },
              ],
              to: { x: 8, y: 44 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 3 },
          ],
          caption: '5 veers to the top then screens — 3 comes tight to the left wing and gets the ball.',
        },
      ];
    case 'weave':
      return [
        {
          index: 0,
          label: 'Weave',
          players: [
            P(3, 8, 44), // left wing
            P(4, 38, 16), // left block
            P(5, 62, 16), // right block
            P(2, 93, 42), // right wing
            P(1, 50, 68, true), // top of the 3 with the ball
          ],
          actions: [
            // 1 and 2 meet between the right wing and right slot for the DHO
            {
              kind: 'dribble',
              fromPlayer: 1,
              style: 'arc',
              via: [{ x: 64, y: 56 }],
              to: { x: 80, y: 48 },
            },
            {
              kind: 'move',
              fromPlayer: 2,
              parallel: true,
              style: 'arc',
              via: [{ x: 90, y: 48 }],
              to: { x: 82, y: 58 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
            // after the handoff, 1 fills the right wing and 2 takes the top
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'line',
              to: { x: 93, y: 42 },
            },
            {
              kind: 'dribble',
              fromPlayer: 2,
              parallel: true,
              style: 'arc',
              via: [{ x: 68, y: 56 }],
              to: { x: 50, y: 68 },
            },
            // 2 and 3 weave the same exchange on the left
            {
              kind: 'dribble',
              fromPlayer: 2,
              style: 'arc',
              via: [{ x: 36, y: 56 }],
              to: { x: 20, y: 48 },
            },
            {
              kind: 'move',
              fromPlayer: 3,
              parallel: true,
              style: 'arc',
              via: [{ x: 10, y: 48 }],
              to: { x: 18, y: 58 },
            },
            { kind: 'pass', fromPlayer: 2, toPlayer: 3 },
            // after the handoff, 2 fills the left wing and 3 takes the top
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'line',
              to: { x: 8, y: 44 },
            },
            {
              kind: 'dribble',
              fromPlayer: 3,
              parallel: true,
              style: 'arc',
              via: [{ x: 32, y: 56 }],
              to: { x: 50, y: 68 },
            },
          ],
          caption: 'Weave DHOs both ways — 1/2 on the right, then 2/3 on the left.',
        },
      ];
    case 'wheel':
      return [
        {
          index: 0,
          label: 'Wheel',
          players: [
            P(3, 4, 8), // left corner
            P(4, 38, 40), // left elbow
            P(1, 50, 68), // top of the 3
            P(2, 93, 42, true), // right wing with the ball
            P(5, 62, 16), // right block
          ],
          actions: [
            // 4 and 5 move into screens together first
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              showArrow: false,
              to: { x: 38, y: 58 },
            },
            {
              kind: 'move',
              fromPlayer: 5,
              parallel: true,
              style: 'line',
              showArrow: false,
              to: { x: 54, y: 14 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 1,
              to: { x: 38, y: 58 },
              screenAlign: 'sideline',
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 3,
              parallel: true,
              to: { x: 54, y: 14 },
              screenAlign: 'sideline',
            },
            // 1 wheels to the left wing above/left of 4
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              via: [
                { x: 32, y: 68 },
                { x: 20, y: 58 },
              ],
              to: { x: 8, y: 44 },
            },
            // 3 wheels to the right corner below 5
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              parallel: true,
              via: [
                { x: 30, y: 6 },
                { x: 64, y: 6 },
              ],
              to: { x: 96, y: 8 },
            },
            { kind: 'pass', fromPlayer: 2, toPlayer: 3 },
            // 4 and 5 hold their screens — 1 and 2 wheel again, 3 fills
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              to: { x: 38, y: 58 },
              screenAlign: 'sideline',
              showArrow: false,
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 1,
              parallel: true,
              to: { x: 54, y: 14 },
              screenAlign: 'sideline',
              showArrow: false,
            },
            // 1 wheels to the right corner below 5
            {
              kind: 'move',
              fromPlayer: 1,
              style: 'arc',
              parallel: true,
              via: [
                { x: 20, y: 20 },
                { x: 40, y: 8 },
                { x: 70, y: 6 },
              ],
              to: { x: 96, y: 8 },
            },
            // 2 wheels to the left wing left/above 4
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 70, y: 58 },
                { x: 48, y: 68 },
                { x: 28, y: 62 },
              ],
              to: { x: 8, y: 44 },
            },
            // 3 fills up to the right wing
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'line',
              parallel: true,
              to: { x: 93, y: 42 },
            },
          ],
          caption: 'Screens hold — 1 and 2 wheel again as 3 fills the right wing.',
        },
      ];
    case 'widePinDown':
      return [
        {
          index: 0,
          label: 'Wide Pin Down',
          players: [
            P(3, 4, 8), // left corner
            P(4, 30, 64), // left slot
            P(1, 70, 64, true), // right slot with the ball
            P(5, 62, 16), // right block
            P(2, 96, 8), // right corner
          ],
          actions: [
            // 4 drops into a close horizontal pin for 3
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              showArrow: false,
              via: [{ x: 16, y: 36 }],
              to: { x: 10, y: 16 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 3,
              to: { x: 10, y: 16 },
              screenAlign: 'baseline',
            },
            // 3 comes to the left wing around/left of 4
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              parallel: true,
              via: [
                { x: 4, y: 18 },
                { x: 4, y: 32 },
              ],
              to: { x: 8, y: 44 },
            },
          ],
          caption: '4 pins close for 3 — 3 comes left around to the left wing.',
        },
      ];
    case 'wingExchange':
      return [
        {
          index: 0,
          label: 'Wing Exchange',
          players: [
            P(3, 8, 44), // left wing
            P(2, 93, 42), // right wing
            P(1, 50, 68, true), // top of the 3 with the ball
            P(5, 38, 16), // left block
            P(4, 62, 16), // right block
          ],
          actions: [
            // 3 and 2 exchange wings, cutting below 4 and 5
            {
              kind: 'move',
              fromPlayer: 3,
              style: 'arc',
              via: [
                { x: 24, y: 10 },
                { x: 50, y: 8 },
                { x: 76, y: 10 },
              ],
              to: { x: 93, y: 42 },
            },
            {
              kind: 'move',
              fromPlayer: 2,
              parallel: true,
              style: 'arc',
              via: [
                { x: 76, y: 10 },
                { x: 50, y: 8 },
                { x: 24, y: 10 },
              ],
              to: { x: 8, y: 44 },
            },
          ],
          caption: '3 and 2 exchange wings — cutting below 4 and 5 on the blocks.',
        },
      ];
    case 'xCut':
      return [
        {
          index: 0,
          label: 'X',
          players: [
            P(3, 8, 44), // left wing
            P(1, 50, 68), // top of the 3
            P(2, 93, 42, true), // right wing with the ball
            P(5, 62, 40), // right elbow
            P(4, 62, 16), // right block
          ],
          actions: [
            { kind: 'pass', fromPlayer: 2, toPlayer: 1 },
            { kind: 'pass', fromPlayer: 1, toPlayer: 3 },
            // 5 and 4 cross once 1 hits 3
            {
              kind: 'move',
              fromPlayer: 5,
              parallel: true,
              style: 'arc',
              via: [{ x: 50, y: 28 }],
              to: { x: 38, y: 16 },
            },
            {
              kind: 'move',
              fromPlayer: 4,
              parallel: true,
              style: 'arc',
              via: [{ x: 50, y: 28 }],
              to: { x: 38, y: 40 },
            },
          ],
          caption: 'Ball swings 2 to 1 to 3 — then 5 and 4 cut across in an X.',
        },
      ];
    case 'zaga':
      return [
        {
          index: 0,
          label: 'Zaga',
          players: [
            P(2, 4, 8), // left corner
            P(1, 8, 44, true), // left wing with the ball
            P(4, 30, 64), // left slot
            P(5, 38, 16), // left block
            P(3, 96, 8), // right corner
          ],
          actions: [
            // 4 drops left of 5 into a horizontal screen
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              showArrow: false,
              via: [{ x: 28, y: 40 }],
              to: { x: 26, y: 16 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              to: { x: 26, y: 16 },
              screenAlign: 'baseline',
            },
            // 2 goes below 4, then around/left up to the left slot
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 16, y: 6 },
                { x: 22, y: 8 },
                { x: 18, y: 28 },
                { x: 22, y: 48 },
              ],
              to: { x: 30, y: 64 },
            },
            // 5 lifts to the top on a right angle
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              parallel: true,
              via: [
                { x: 50, y: 16 },
                { x: 50, y: 40 },
              ],
              to: { x: 50, y: 68 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
            // 4 clears to the left corner
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'line',
              to: { x: 4, y: 8 },
            },
            // 5 sets a screen for 2
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              showArrow: false,
              via: [{ x: 44, y: 64 }],
              to: { x: 42, y: 58 },
            },
            {
              kind: 'screen',
              fromPlayer: 5,
              forPlayer: 2,
              to: { x: 42, y: 58 },
              screenAlign: 'sideline',
            },
            // 2 cuts to the right elbow around/right of 5
            {
              kind: 'dribble',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 40, y: 68 },
                { x: 52, y: 64 },
                { x: 60, y: 52 },
              ],
              to: { x: 62, y: 40 },
            },
            // 5 rolls to the basket on a left angle
            {
              kind: 'move',
              fromPlayer: 5,
              style: 'arc',
              via: [
                { x: 34, y: 48 },
                { x: 40, y: 28 },
              ],
              to: { x: 50, y: 18 },
            },
          ],
          caption: '4 clears — 5 screens for 2 to the right elbow, then rolls to the rim.',
        },
      ];
    case 'zipper':
      return [
        {
          index: 0,
          label: 'Setup',
          players: [
            P(1, 93, 42, true), // right wing with the ball
            P(2, 62, 16), // right block
            P(3, 8, 44), // left wing
            P(4, 60, 70), // a couple steps right of the top of the key, behind the 3
            P(5, 38, 16), // left block
          ],
          actions: [],
          caption: '2 on the right block — 4 starts right of the top of the key.',
        },
        {
          index: 1,
          label: 'Zipper',
          players: [
            P(1, 93, 42, true),
            P(2, 62, 16),
            P(3, 8, 44),
            P(4, 60, 70),
            P(5, 38, 16),
          ],
          actions: [
            // 4 curves slightly right into a screen just below 2
            {
              kind: 'move',
              fromPlayer: 4,
              style: 'arc',
              showArrow: false,
              via: [{ x: 66, y: 50 }],
              to: { x: 64, y: 28 },
            },
            {
              kind: 'screen',
              fromPlayer: 4,
              forPlayer: 2,
              to: { x: 64, y: 28 },
              screenAlign: 'baseline',
            },
            // 2 curves right around 4's screen up into the right slot
            {
              kind: 'move',
              fromPlayer: 2,
              style: 'arc',
              parallel: true,
              via: [
                { x: 70, y: 24 },
                { x: 74, y: 40 },
                { x: 72, y: 54 },
              ],
              to: { x: 70, y: 64 },
            },
            { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
          ],
          caption: '4 screens below 2 — 2 zips up into the right slot and gets the ball.',
        },
      ];
    case 'genericCut':
      return genericFrames(name, [
        P(1, 22, 45, true),
        P(2, 78, 42),
        P(3, 50, 78),
        P(4, 35, 22),
        P(5, 65, 22),
      ], [
        { kind: 'move', fromPlayer: 2, to: { x: 55, y: 20 } },
        { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
      ]);
    case 'genericScreen':
      return genericFrames(name, [
        P(1, 50, 78, true),
        P(2, 78, 28),
        P(3, 22, 40),
        P(4, 68, 40),
        P(5, 40, 22),
      ], [
        { kind: 'screen', fromPlayer: 4, forPlayer: 2, to: { x: 72, y: 36 } },
        { kind: 'move', fromPlayer: 2, to: { x: 75, y: 55 } },
        { kind: 'pass', fromPlayer: 1, toPlayer: 2 },
      ]);
    case 'genericBallScreen':
      return genericFrames(name, [
        P(1, 48, 68, true),
        P(2, 82, 35),
        P(3, 18, 35),
        P(4, 55, 58),
        P(5, 40, 22),
      ], [
        { kind: 'screen', fromPlayer: 4, forPlayer: 1, to: { x: 52, y: 62 } },
        { kind: 'dribble', fromPlayer: 1, to: { x: 62, y: 50 } },
      ]);
    case 'genericHandoff':
      return genericFrames(name, [
        P(1, 40, 55, true),
        P(2, 62, 48),
        P(3, 18, 30),
        P(4, 50, 22),
        P(5, 82, 30),
      ], [
        { kind: 'dribble', fromPlayer: 1, to: { x: 55, y: 50 } },
        { kind: 'move', fromPlayer: 2, to: { x: 55, y: 50 } },
        { kind: 'dribble', fromPlayer: 2, to: { x: 45, y: 38 } },
      ]);
    case 'genericPost':
      return genericFrames(name, [
        P(1, 22, 50, true),
        P(2, 78, 40),
        P(3, 82, 22),
        P(4, 50, 48),
        P(5, 58, 18),
      ], [
        { kind: 'pass', fromPlayer: 1, toPlayer: 5 },
        { kind: 'move', fromPlayer: 4, to: { x: 48, y: 28 } },
      ]);
    case 'genericSpacing':
      return genericFrames(name, [
        P(1, 50, 70, true),
        P(2, 85, 40),
        P(3, 15, 40),
        P(4, 72, 22),
        P(5, 28, 22),
      ], [
        { kind: 'move', fromPlayer: 2, to: { x: 88, y: 28 } },
        { kind: 'move', fromPlayer: 3, to: { x: 12, y: 28 } },
      ]);
    case 'genericSet':
    default:
      return genericFrames(name, [
        P(1, 50, 75, true),
        P(2, 80, 40),
        P(3, 20, 40),
        P(4, 60, 55),
        P(5, 40, 22),
      ], [
        { kind: 'screen', fromPlayer: 4, forPlayer: 1, to: { x: 52, y: 62 } },
        { kind: 'dribble', fromPlayer: 1, to: { x: 62, y: 55 } },
        { kind: 'move', fromPlayer: 5, to: { x: 55, y: 18 } },
        { kind: 'pass', fromPlayer: 1, toPlayer: 5 },
      ]);
  }
}

function genericFrames(
  name: string,
  players: PlayerMarker[],
  actions: PlayFrame['actions'],
): PlayFrame[] {
  return [
    {
      index: 0,
      label: 'Action',
      players,
      actions,
      caption: `${name} — watch spacing, timing, and the second action.`,
    },
  ];
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[()/]/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const SEEDS: Seed[] = [
  { index: 1, name: 'Back Cut', category: 'cut', difficulty: 'intro', definition: 'A back cut is any cut behind the defense towards the rim.', tips: ['Set up with a hard jab or V-cut first.', 'Show hands for the bounce pass.'], tags: ['cut', 'rim'], template: 'backCut' },
  { index: 2, name: 'Bulldog', category: 'set', difficulty: 'advanced', definition: 'Bulldog is when a ball screen and cross screen are being set simultaneously.', tips: ['Time both screens together.', 'Look high-low after the cross.'], tags: ['ball-screen', 'cross'], template: 'bulldog' },
  { index: 3, name: 'Bump', category: 'screen', difficulty: 'intermediate', definition: 'A bump is a short, physical contact screen used to free a cutter or create separation without a full hold.', tips: ['Angle the body — don’t reach.'], tags: ['screen'], template: 'bump' },
  { index: 4, name: 'Carolina', category: 'set', difficulty: 'advanced', definition: 'Carolina is a named set that typically pairs a ball-side action with weak-side screening to create a primary scorer look.', tips: ['Know your secondary if the first option is covered.'], tags: ['set'], template: 'carolina' },
  { index: 5, name: 'Celtic', category: 'set', difficulty: 'advanced', definition: 'Celtic is a named action/set often built around staggered or sequential screens to free a shooter or cutter.', tips: ['Sprint the second screen — that’s the money look.'], tags: ['set', 'stagger'], template: 'celtic' },
  { index: 6, name: 'Chicago', aliases: ['Pin Down DHO'], category: 'handoff', difficulty: 'intermediate', definition: 'Chicago combines a pin-down with a dribble handoff, giving the receiver momentum into the catch.', tips: ['Receiver must sprint off the pin into the DHO.'], tags: ['dho', 'pin-down'], template: 'chicago' },
  { index: 7, name: 'Chin', category: 'set', difficulty: 'advanced', definition: 'Chin is a continuity-style set featuring UCLA-style cutting and post screening actions.', tips: ['Cut hard — soft cuts kill continuity.'], tags: ['continuity', 'ucla'], template: 'chin' },
  { index: 8, name: 'Chop', category: 'cut', difficulty: 'intermediate', definition: 'Chop is a sharp change-of-direction cut, often used to shed a defender before receiving on the wing or slot.', tips: ['Plant and explode — sell the fake.'], tags: ['cut'], template: 'chop' },
  { index: 9, name: 'Clear', category: 'spacing', difficulty: 'intro', definition: 'Clear means vacating a side of the floor to create isolation space or open driving lanes.', tips: ['Clear early so help can’t recover late.'], tags: ['spacing', 'iso'], template: 'clear' },
  { index: 10, name: 'Cross Screen', category: 'screen', difficulty: 'intro', definition: 'A cross screen is set horizontally across the lane to free a post or cutter to the opposite block.', tips: ['Screen the body, not the air.'], tags: ['screen', 'post'], template: 'crossScreen' },
  { index: 11, name: 'Cyclone', category: 'set', difficulty: 'advanced', definition: 'Cyclone is a rotating screening action that whirls cutters through multiple screen angles.', tips: ['Keep spacing while rotating.'], tags: ['set'], template: 'cyclone' },
  { index: 12, name: 'Diamond', category: 'set', difficulty: 'intermediate', definition: 'Diamond aligns four players in a diamond shape around the ball to create cut and handoff options.', tips: ['Hold shape until the read triggers.'], tags: ['set', 'spacing'], template: 'diamond' },
  { index: 13, name: 'Dive', category: 'cut', difficulty: 'intro', definition: 'A dive is a hard cut to the rim, often by a screener or big after an initial action.', tips: ['Dive with hands ready — expect the bounce pass.'], tags: ['cut', 'rim'], template: 'dive' },
  { index: 14, name: 'Double Drag', category: 'ball_screen', difficulty: 'intermediate', definition: 'A double drag is when two trailing players set a ball screen.', tips: ['First screen sets up the second — don’t bunch.'], tags: ['drag', 'pnr'], template: 'doubleDrag' },
  { index: 15, name: 'Double Screen', category: 'screen', difficulty: 'intermediate', definition: 'A double screen uses two screeners together (side-by-side or stacked) to free a cutter.', tips: ['Communicate which door the cutter wants.'], tags: ['screen'], template: 'doubleScreen' },
  { index: 16, name: 'Down Screen', aliases: ['Pin Down'], category: 'screen', difficulty: 'intro', definition: 'A down screen (pin down) is set toward the baseline so a player can come up to catch on the perimeter.', tips: ['Set it at an angle the defender can’t squeeze through.'], tags: ['pin-down', 'screen'], template: 'downScreen' },
  { index: 17, name: 'Drag', category: 'ball_screen', difficulty: 'intro', definition: 'A drag is a ball screen set by a trailer in transition or early offense.', tips: ['Set it early before the defense loads the paint.'], tags: ['transition', 'pnr'], template: 'drag' },
  { index: 18, name: 'Dribble Handoff', aliases: ['DHO'], category: 'handoff', difficulty: 'intro', definition: 'A dribble handoff is an exchange where the ball handler dribbles to a teammate and hands the ball off for an attack.', tips: ['Hand off on the move — freeze frames get tipped.'], tags: ['dho'], template: 'dho' },
  { index: 19, name: 'Dribble Push', category: 'spacing', difficulty: 'intro', definition: 'A dribble push advances the ball quickly up the floor to force early advantage before the defense sets.', tips: ['Push middle — force help decisions.'], tags: ['transition'], template: 'dribblePush' },
  { index: 20, name: 'Drift', aliases: ['Stunt'], category: 'spacing', difficulty: 'intermediate', definition: 'A drift (or stunt) is a short move toward the ball or help gap to occupy a defender, then recover to space.', tips: ['Drift with purpose — fake help, then space.'], tags: ['spacing'], template: 'drift' },
  { index: 21, name: 'Duck-In', category: 'post', difficulty: 'intermediate', definition: 'A duck-in is a post sealing move where the big drops a shoulder and establishes deep position for a catch.', tips: ['Seal first, then show hands.'], tags: ['post'], template: 'duckIn' },
  { index: 22, name: 'Elevate', aliases: ['Lift'], category: 'spacing', difficulty: 'intro', definition: 'Elevate (lift) means relocating up the floor or to a higher spot to create driving space or a catch-and-shoot lane.', tips: ['Lift as the ball penetrates.'], tags: ['spacing'], template: 'elevate' },
  { index: 23, name: 'Elevator', aliases: ['Gate', 'Fence', 'Gator'], category: 'screen', difficulty: 'intermediate', definition: 'An elevator (gate/fence) has a cutter run between two screeners who close together like elevator doors.', tips: ['Doors close on the defender’s hips.'], tags: ['screen', 'shooter'], template: 'elevator' },
  { index: 24, name: 'Fade', category: 'cut', difficulty: 'intro', definition: 'A fade is a cut or relocate away from the ball into space, often for a three after a drive.', tips: ['Fade to your shot pocket.'], tags: ['spacing', '3pt'], template: 'fade' },
  { index: 25, name: 'Fill Cut', category: 'cut', difficulty: 'intro', definition: 'A fill cut replaces an empty spot on the perimeter after a teammate cuts or drives.', tips: ['Fill behind the ball — keep the floor balanced.'], tags: ['cut', 'spacing'], template: 'fillCut' },
  { index: 26, name: 'Flare', aliases: ['Fan Screen'], category: 'screen', difficulty: 'intermediate', definition: 'A flare (fan) screen is set so the cutter moves away from the ball to the perimeter for a catch-and-shoot.', tips: ['Screener’s back faces the ball.'], tags: ['screen', '3pt'], template: 'flare' },
  { index: 27, name: 'Flash', category: 'cut', difficulty: 'intro', definition: 'A flash is a hard cut from the weak side or baseline into the middle (often the elbow or nail) to catch and attack.', tips: ['Flash with hands high — present a target.'], tags: ['cut'], template: 'flash' },
  { index: 28, name: 'Flat', category: 'ball_screen', difficulty: 'intermediate', definition: 'A flat ball screen is set more horizontally (parallel to the baseline) to force a specific coverage or middle drive.', tips: ['Angle forces the defender over or under.'], tags: ['pnr'], template: 'flat' },
  { index: 29, name: 'Flex', category: 'set', difficulty: 'intermediate', definition: 'Flex is a continuity offense built on down screens and flex (baseline) cuts off screens away from the ball.', tips: ['Cut off the screener’s shoulder.'], tags: ['continuity'], template: 'flex' },
  { index: 30, name: 'Flip', category: 'ball_screen', difficulty: 'intermediate', definition: 'A flip reverses the ball-screen angle — the screener resets to the opposite side to attack a new coverage.', tips: ['Communicate the flip before you reset.'], tags: ['pnr'], template: 'flip' },
  { index: 31, name: 'Flip Ball Screen', category: 'ball_screen', difficulty: 'intermediate', definition: 'A flip ball screen is the re-angled screen after an initial rejected or covered pick-and-roll.', tips: ['Reject first, then flip if help loads.'], tags: ['pnr'], template: 'flipBallScreen' },
  { index: 32, name: 'Flood', category: 'spacing', difficulty: 'intermediate', definition: 'Flood overloads one side of the floor with multiple players, opening the weak side for drives or skips.', tips: ['Don’t clog the strong-side drive lane.'], tags: ['spacing', 'overload'], template: 'flood' },
  { index: 33, name: 'Floppy', aliases: ['Single Double'], category: 'set', difficulty: 'advanced', definition: 'Floppy (single-double) sends a baseline runner into either a single screen or a double screen based on the read.', tips: ['Call your side early with a hand signal.'], tags: ['shooter', 'set'], template: 'floppy' },
  { index: 34, name: 'Gaggle', category: 'set', difficulty: 'advanced', definition: 'Gaggle clusters multiple screeners together to create chaos and free a designated shooter or cutter.', tips: ['Stay connected — gaps kill the gaggle.'], tags: ['set'], template: 'gaggle' },
  { index: 35, name: 'Gaggle Post', category: 'post', difficulty: 'advanced', definition: 'Gaggle Post uses clustered screening action to free a post catch or duck-in near the rim.', tips: ['Seal after the scramble.'], tags: ['post', 'set'], template: 'gagglePost' },
  { index: 36, name: 'Hammer', category: 'set', difficulty: 'advanced', definition: 'Hammer is a backdoor / weak-side action often triggered after a drive or skip, hitting a cutter behind the help.', tips: ['Weak-side cutter times the help collapse.'], tags: ['backdoor', 'set'], template: 'hammer' },
  { index: 37, name: 'Hawk', category: 'set', difficulty: 'advanced', definition: 'Hawk is a named set typically featuring wing ball-screen or handoff actions with weak-side screening.', tips: ['Second side is often the cleanest look.'], tags: ['set'], template: 'hawk' },
  { index: 38, name: 'Hi/Lo', category: 'post', difficulty: 'intro', definition: 'Hi/Lo is high-post to low-post passing after a seal, creating an interior scoring chance.', tips: ['High post must see the seal before feeding.'], tags: ['post'], template: 'hiLo' },
  { index: 39, name: 'Hook', category: 'screen', difficulty: 'intermediate', definition: 'A hook screen is angled to “hook” a defender and free a cutter curling or fading to space.', tips: ['Wide base, hold the contact legally.'], tags: ['screen'], template: 'hook' },
  { index: 40, name: 'Hook Double', category: 'screen', difficulty: 'advanced', definition: 'Hook Double pairs two hook-style screens in sequence or together for a primary cutter.', tips: ['Stagger the timing so the second screen bites.'], tags: ['screen'], template: 'hookDouble' },
  { index: 41, name: 'Hoosier', category: 'set', difficulty: 'advanced', definition: 'Hoosier is a named set emphasizing motion cutting, screening, and reading help defense.', tips: ['Play out of reads, not memorized spots only.'], tags: ['set'], template: 'hoosier' },
  { index: 42, name: 'Iso', category: 'spacing', difficulty: 'intro', definition: 'Iso clears space for a one-on-one attack by a designated scorer.', tips: ['Corners stay deep — don’t help the help.'], tags: ['iso'], template: 'iso' },
  { index: 43, name: 'Jayhawk', category: 'set', difficulty: 'advanced', definition: 'Jayhawk is a named action/set often built around ball-screen entries and weak-side lifts.', tips: ['Lift opposite the screen to open the pocket.'], tags: ['set'], template: 'jayhawk' },
  { index: 44, name: 'Jazz', aliases: ['Utah PTP'], category: 'set', difficulty: 'advanced', definition: 'Jazz (Utah PTP) is point-to-post action: feed the post, then cut or screen around the catch.', tips: ['Cut with purpose after the entry pass.'], tags: ['ptp', 'post'], template: 'jazz' },
  { index: 45, name: 'Lob', category: 'cut', difficulty: 'intermediate', definition: 'A lob is an alley-oop style pass to a diving cutter or roller above the rim.', tips: ['Throw it where only your teammate can finish.'], tags: ['rim', 'pnr'], template: 'lob' },
  { index: 46, name: 'Lobo', category: 'set', difficulty: 'advanced', definition: 'Lobo is a named set featuring screening sequences designed to free a cutter toward the rim or perimeter.', tips: ['Know the counter if the lob is taken away.'], tags: ['set'], template: 'lobo' },
  { index: 47, name: 'Logo PNR', category: 'ball_screen', difficulty: 'intermediate', definition: 'Logo PNR is a pick-and-roll initiated near the logo / high perimeter for space and pull-up threes.', tips: ['Big must sprint into the screen from deep.'], tags: ['pnr'], template: 'logoPnr' },
  { index: 48, name: 'Loop', aliases: ['Triple Stagger'], category: 'screen', difficulty: 'advanced', definition: 'Loop (triple stagger) sends a cutter around three staggered screens into a catch.', tips: ['Patience — let each screen develop.'], tags: ['stagger', 'shooter'], template: 'loop' },
  { index: 49, name: 'Miami', category: 'set', difficulty: 'advanced', definition: 'Miami is a named DHO / pin-down family used to get shooters downhill or into catch-and-shoot rhythm.', tips: ['Attack the handoff downhill.'], tags: ['dho', 'set'], template: 'miami' },
  { index: 50, name: 'Moon', category: 'set', difficulty: 'advanced', definition: 'Moon is a named set that typically creates a looping cut or screen path for a primary option.', tips: ['Maintain spacing on the weak side.'], tags: ['set'], template: 'moon' },
  { index: 51, name: 'Orlando', aliases: ['DHO Pin Down'], category: 'handoff', difficulty: 'intermediate', definition: 'Orlando pairs a dribble handoff with a pin-down, combining two actions into one scoring sequence.', tips: ['Pin-down first, then flow into the DHO.'], tags: ['dho', 'pin-down'], template: 'orlando' },
  { index: 52, name: 'Phoenix', category: 'set', difficulty: 'advanced', definition: 'Phoenix is a named set emphasizing pace, spacing, and sequential screening for open threes.', tips: ['Sprint transitions into the set.'], tags: ['set'], template: 'phoenix' },
  { index: 53, name: 'Pick & Pop', category: 'ball_screen', difficulty: 'intro', definition: 'Pick & pop is a ball screen where the screener relocates to space for a jump shot instead of rolling.', tips: ['Pop to your range immediately after contact.'], tags: ['pnr', '3pt'], template: 'pickPop' },
  { index: 54, name: 'Pick & Roll', category: 'ball_screen', difficulty: 'intro', definition: 'Pick & roll is a ball screen followed by the screener rolling to the rim while the handler attacks.', tips: ['Read the coverage: reject, split, or pocket pass.'], tags: ['pnr'], template: 'pickRoll' },
  { index: 55, name: 'Pinch Post', category: 'post', difficulty: 'intermediate', definition: 'Pinch post feeds the elbow/high post, then plays two-man game (cut, handoff, or rip) from there.', tips: ['Elbow catch must see both sides.'], tags: ['post', 'two-man'], template: 'pinchPost' },
  { index: 56, name: 'Pistol', category: 'set', difficulty: 'intermediate', definition: 'Pistol is early-offense side action combining a wing catch with a drag/DHO or ball screen.', tips: ['Keep it early — don’t let the defense set.'], tags: ['early', 'dho'], template: 'pistol' },
  { index: 57, name: 'Piston', aliases: ['Iverson'], category: 'set', difficulty: 'advanced', definition: 'Piston (Iverson) cuts a player across staggered screens along the free-throw line extended.', tips: ['Come off tight — no looping wide.'], tags: ['iverson', 'stagger'], template: 'piston' },
  { index: 58, name: 'Pitch', category: 'handoff', difficulty: 'intro', definition: 'A pitch is a quick handoff or short pass exchange, often in transition or as a pitch-ahead.', tips: ['Pitch ahead before the defense loads.'], tags: ['handoff', 'transition'], template: 'pitch' },
  { index: 59, name: 'Point', category: 'set', difficulty: 'intermediate', definition: 'Point is a named entry/set that starts with the point initiating screening or cutting sequences.', tips: ['Point must dictate tempo with the first pass.'], tags: ['set'], template: 'point' },
  { index: 60, name: 'Post Cutting', category: 'post', difficulty: 'intermediate', definition: 'Post cutting uses the post as a hub — cutters move off the post catch for layups, kick-outs, or reseals.', tips: ['Cut after the catch, not before.'], tags: ['post', 'cut'], template: 'postCutting' },
  { index: 61, name: 'Power', category: 'ball_screen', difficulty: 'intermediate', definition: 'Power is a strong-side ball-screen attack designed to create a downhill drive or dump-off.', tips: ['Big seals the roller lane after the screen.'], tags: ['pnr'], template: 'power' },
  { index: 62, name: 'Power Ram', category: 'ball_screen', difficulty: 'advanced', definition: 'Power Ram combines a ram screen into a power ball-screen look for a downhill advantage.', tips: ['Ram timing must arrive as the handler commits.'], tags: ['ram', 'pnr'], template: 'powerRam' },
  { index: 63, name: 'Ram', category: 'ball_screen', difficulty: 'intermediate', definition: 'A ram is a screen set for the screener — freeing the big to sprint into a ball screen with momentum.', tips: ['Ram the big into the PNR — don’t jog it.'], tags: ['ram', 'pnr'], template: 'ram' },
  { index: 64, name: 'Ram Double', category: 'ball_screen', difficulty: 'advanced', definition: 'Ram Double uses two ram-style screens or a double action to free the ball-screen setter.', tips: ['Second ram is the misdirection.'], tags: ['ram'], template: 'ramDouble' },
  { index: 65, name: 'Re-Screen', category: 'ball_screen', difficulty: 'intermediate', definition: 'A re-screen is a second ball screen after the first is rejected, slipped, or covered.', tips: ['Reset spacing before the second screen.'], tags: ['pnr'], template: 'reScreen' },
  { index: 66, name: 'Reverse Seal', category: 'post', difficulty: 'advanced', definition: 'A reverse seal flips the post sealing angle to catch on the opposite shoulder or reverse pivot.', tips: ['Feel the defender, then reverse the pin.'], tags: ['post'], template: 'reverseSeal' },
  { index: 67, name: 'Rip', category: 'cut', difficulty: 'intermediate', definition: 'A rip is a hard cut off a post or elbow catch, ripping toward the rim or baseline.', tips: ['Rip off the defender’s high side.'], tags: ['cut', 'post'], template: 'rip' },
  { index: 68, name: 'Rip Double', category: 'screen', difficulty: 'advanced', definition: 'Rip Double layers a rip cut with double-screen assistance for the cutter.', tips: ['Screens must land as the rip starts.'], tags: ['cut', 'screen'], template: 'ripDouble' },
  { index: 69, name: 'Rocket', category: 'set', difficulty: 'advanced', definition: 'Rocket is a named quick-hitting action designed to create an early open look off transition or entry.', tips: ['Play it fast — hesitation kills rocket.'], tags: ['set'], template: 'rocket' },
  { index: 70, name: 'Roll/Replace', aliases: ['Trade'], category: 'ball_screen', difficulty: 'intermediate', definition: 'Roll/Replace (trade) has the roller dive while another big or wing replaces behind into space.', tips: ['Replace as soon as the roll clears the paint.'], tags: ['pnr', 'spacing'], template: 'rollReplace' },
  { index: 71, name: 'Roll/Short Roll', aliases: ['Hoiberg Roll'], category: 'ball_screen', difficulty: 'intermediate', definition: 'A short roll stops above the charge circle as a passer/connector instead of finishing at the rim.', tips: ['Short roll = playmaker — find the kick-out.'], tags: ['pnr'], template: 'rollShortRoll' },
  { index: 72, name: 'Rub', category: 'screen', difficulty: 'intermediate', definition: 'A rub is a moving brush screen — light contact used to free a cutter without a full stationary hold.', tips: ['Keep moving legally through the rub.'], tags: ['screen'], template: 'rub' },
  { index: 73, name: 'Rub Double', category: 'screen', difficulty: 'advanced', definition: 'Rub Double uses two consecutive rub screens to free a cutter into space.', tips: ['Chain the rubs without traveling wide.'], tags: ['screen'], template: 'rubDouble' },
  { index: 74, name: 'Runner', category: 'cut', difficulty: 'intermediate', definition: 'A runner sprints a designated path (often baseline or slot) into a screen or scoring catch.', tips: ['Full speed — jogging runners get trailed.'], tags: ['cut'], template: 'runner' },
  { index: 75, name: 'Scissor', category: 'cut', difficulty: 'intermediate', definition: 'Scissor cuts are crossing cuts that slice past each other off a post or high stack.', tips: ['Cross tight — leave no gap for a switch.'], tags: ['cut'], template: 'scissor' },
  { index: 76, name: 'Shallow Cut', category: 'cut', difficulty: 'intro', definition: 'A shallow cut is a short exchange cut across the perimeter (often slot-to-wing) to relocate the ball handler.', tips: ['Cut shallow, then space deep.'], tags: ['cut', 'spacing'], template: 'shallowCut' },
  { index: 77, name: 'Short Roll', aliases: ['Draymond Roll'], category: 'ball_screen', difficulty: 'intermediate', definition: 'A short roll (Draymond roll) is a playmaking roll to the nail/elbow area to dish rather dunk.', tips: ['Catch, pivot, and find the open man.'], tags: ['pnr', 'pass'], template: 'shortRoll' },
  { index: 78, name: 'Shuffle', aliases: ['Badger'], category: 'set', difficulty: 'advanced', definition: 'Shuffle/Badger is a continuity-style action with shuffle cuts off post screens and weak-side motion.', tips: ['Cut off the post screener’s hip.'], tags: ['continuity'], template: 'shuffleBadger' },
  { index: 79, name: 'Slash', aliases: ['Open'], category: 'cut', difficulty: 'intro', definition: 'A slash (open) is an aggressive drive cut toward the rim into open space.', tips: ['Slash when help is late or loaded elsewhere.'], tags: ['cut', 'drive'], template: 'slash' },
  { index: 80, name: 'Slice', category: 'cut', difficulty: 'intermediate', definition: 'A slice is a diagonal cut through the defense, often from wing to opposite block or nail.', tips: ['Slice behind the help, not into it.'], tags: ['cut'], template: 'slice' },
  { index: 81, name: 'Slide', category: 'spacing', difficulty: 'intro', definition: 'A slide is a short lateral relocate to maintain spacing or open a passing lane.', tips: ['Slide as the ball moves — don’t ball-watch.'], tags: ['spacing'], template: 'slide' },
  { index: 82, name: 'Slip', aliases: ['Silver'], category: 'ball_screen', difficulty: 'intermediate', definition: 'A slip (silver) is when the screener abandons the screen early and cuts to the rim as the defense overplays.', tips: ['Slip when you feel the switch/hedge early.'], tags: ['pnr'], template: 'slip' },
  { index: 83, name: 'Slot Screen', category: 'screen', difficulty: 'intermediate', definition: 'A slot screen is set in the slot area for a ball handler or cutter coming off the slot.', tips: ['Keep the slot open for the second side.'], tags: ['screen'], template: 'slotScreen' },
  { index: 84, name: 'Snap', category: 'set', difficulty: 'advanced', definition: 'Snap is a quick-hitting named action designed to create an immediate open catch or drive.', tips: ['Execute on the catch — no extra dribbles.'], tags: ['set'], template: 'snap' },
  { index: 85, name: 'Spain', category: 'ball_screen', difficulty: 'advanced', definition: 'Spain PNR adds a back screen for the roller after the initial ball screen.', tips: ['Back screener times the roll — late screens foul.'], tags: ['spain', 'pnr'], template: 'spain' },
  { index: 86, name: 'Stack', category: 'set', difficulty: 'intermediate', definition: 'Stack aligns players in a stacked formation (often baseline or elbow) before breaking into cuts and screens.', tips: ['Break the stack on a clear cue.'], tags: ['set'], template: 'stack' },
  { index: 87, name: 'Stagger Screen', category: 'screen', difficulty: 'intro', definition: 'Stagger screens are two (or more) screens set in a staggered line for one cutter.', tips: ['First screen softens, second screen frees.'], tags: ['stagger'], template: 'staggerScreen' },
  { index: 88, name: 'Stagger Wheel', category: 'screen', difficulty: 'advanced', definition: 'Stagger Wheel combines staggered screens with a wheeling cut path around the perimeter.', tips: ['Wheel keeps you coming to the ball.'], tags: ['stagger'], template: 'staggerWheel' },
  { index: 89, name: 'Step-Up', aliases: ['Knicks'], category: 'ball_screen', difficulty: 'intermediate', definition: 'A step-up (Knicks) is a ball screen set from below/side so the handler turns downhill toward the rim.', tips: ['Step up into the defender’s path.'], tags: ['pnr'], template: 'stepUp' },
  { index: 90, name: 'STS', aliases: ['PTP'], category: 'set', difficulty: 'advanced', definition: 'STS (screen-the-screener / PTP variants) screens for a player who just set a screen, creating layered confusion.', tips: ['Second screen is the money action.'], tags: ['sts'], template: 'sts' },
  { index: 91, name: 'Tandem Double', category: 'screen', difficulty: 'advanced', definition: 'Tandem Double uses two screeners working in tandem as a double for one cutter.', tips: ['Stay shoulder-to-shoulder until the cutter clears.'], tags: ['screen'], template: 'tandemDouble' },
  { index: 92, name: 'Tandem Single', category: 'screen', difficulty: 'intermediate', definition: 'Tandem Single is a single-screen look out of a tandem alignment, keeping a second screener as decoy or next action.', tips: ['Decoy must still sell the fake screen.'], tags: ['screen'], template: 'tandemSingle' },
  { index: 93, name: 'Throw Back', category: 'spacing', difficulty: 'intro', definition: 'A throw back is a pass back opposite the drive or swing to punish overhelping.', tips: ['Throw back early — late skips get tipped.'], tags: ['pass', 'spacing'], template: 'throwBack' },
  { index: 94, name: 'Thunder', category: 'set', difficulty: 'advanced', definition: 'Thunder is a named set built for pace and spaced ball-screen or DHO attacks.', tips: ['Play in transition mentality.'], tags: ['set'], template: 'thunder' },
  { index: 95, name: 'Tops', category: 'set', difficulty: 'intermediate', definition: 'Tops initiates action from the top of the key with screening or two-man game options.', tips: ['Keep corners deep for drive-and-kick.'], tags: ['set'], template: 'tops' },
  { index: 96, name: 'Twirl', category: 'cut', difficulty: 'intermediate', definition: 'A twirl is a spinning or curling cut path off a screen into a catch.', tips: ['Twirl tight to the screener.'], tags: ['cut'], template: 'twirl' },
  { index: 97, name: 'Twist', category: 'ball_screen', difficulty: 'advanced', definition: 'A twist flips or twists the ball-screen coverage with a second angle or reject-to-rescreen sequence.', tips: ['Twist after reading the first coverage.'], tags: ['pnr'], template: 'twist' },
  { index: 98, name: 'Two Man Action', category: 'ball_screen', difficulty: 'intro', definition: 'Two-man action is any pick-and-roll, DHO, or give-and-go between a pair while others space.', tips: ['Other three must space — don’t crowd two-man.'], tags: ['two-man'], template: 'twoManAction' },
  { index: 99, name: 'UCLA', aliases: ['Up/Back Screen'], category: 'set', difficulty: 'intermediate', definition: 'UCLA (up/back) features a pass to the wing and a cut off a high-post screen toward the rim.', tips: ['Cut off the screener — don’t loop wide.'], tags: ['ucla'], template: 'ucla' },
  { index: 100, name: 'Valpo', category: 'set', difficulty: 'advanced', definition: 'Valpo is a named set often associated with screening actions that free a cutter or shooter from stacked alignments.', tips: ['Know the counter cut if denied.'], tags: ['set'], template: 'valpo' },
  { index: 101, name: 'Veer', category: 'ball_screen', difficulty: 'intermediate', definition: 'A veer is when the screener slips or veers toward the rim or a new angle instead of finishing the original screen.', tips: ['Veer when the defender jumps the screen early.'], tags: ['pnr', 'slip'], template: 'veer' },
  { index: 102, name: 'Weave', aliases: ['Nova'], category: 'handoff', difficulty: 'intermediate', definition: 'Weave/Nova is continuous handoff action across the perimeter, probing for an open drive or three.', tips: ['Keep the weave tight and on schedule.'], tags: ['dho', 'weave'], template: 'weave' },
  { index: 103, name: 'Wheel', category: 'cut', difficulty: 'intermediate', definition: 'A wheel is a continuous cutting path that wheels a player around screens toward the ball.', tips: ['Keep coming — wheel doesn’t stop early.'], tags: ['cut'], template: 'wheel' },
  { index: 104, name: 'Wide Pin Down', aliases: ['Wave'], category: 'screen', difficulty: 'intermediate', definition: 'A wide pin down (wave) is a pin-down set from a wider angle to free a shooter coming to the wing.', tips: ['Wide angle creates catch space.'], tags: ['pin-down'], template: 'widePinDown' },
  { index: 105, name: 'Wing Exchange', category: 'spacing', difficulty: 'intro', definition: 'A wing exchange swaps two perimeter players’ spots to relocate defenders and refresh spacing.', tips: ['Exchange with purpose — cut through, don’t stroll.'], tags: ['spacing'], template: 'wingExchange' },
  { index: 106, name: 'X', category: 'cut', difficulty: 'intermediate', definition: 'X action features crossing cuts that form an X pattern, often off a post or stack.', tips: ['Cross simultaneously for maximum confusion.'], tags: ['cut'], template: 'xCut' },
  { index: 107, name: 'Zaga', category: 'set', difficulty: 'advanced', definition: 'Zaga is a named set using layered screens and cuts to create a primary scoring window.', tips: ['Execute the first action to set up the second.'], tags: ['set'], template: 'zaga' },
  { index: 108, name: 'Zipper', category: 'cut', difficulty: 'intro', definition: 'A zipper cut sends a baseline player straight up the lane line (zipping up) to the slot or wing.', tips: ['Zipper hard — use the screener if present.'], tags: ['cut', 'entry'], template: 'zipper' },
];

function buildPlays(): Play[] {
  return SEEDS.map((seed) => {
    const aliases = seed.aliases ?? [];
    return {
      id: `play-${String(seed.index).padStart(3, '0')}`,
      slug: slugify(seed.name),
      index: seed.index,
      name: seed.name,
      aliases,
      category: seed.category,
      difficulty: seed.difficulty,
      definition: seed.definition,
      coachingTips: seed.tips ?? ['Watch the second action — that’s often the real scoring chance.'],
      tags: seed.tags ?? [seed.category],
      frames: templates(seed.template, seed.name),
    } satisfies Play;
  });
}

const plays = buildPlays();
const outDir = join(__dirname, '..', 'src');
const jsonPath = join(outDir, 'catalog.json');
const tsPath = join(outDir, 'catalog.ts');

writeFileSync(jsonPath, JSON.stringify(plays, null, 2));
writeFileSync(
  tsPath,
  `import type { Play } from './types';\n\nexport const PLAYS: Play[] = ${JSON.stringify(plays, null, 2)} as Play[];\n\nexport const PLAY_COUNT = PLAYS.length;\n\nexport function getPlayBySlug(slug: string): Play | undefined {\n  return PLAYS.find((p) => p.slug === slug);\n}\n\nexport function getPlayById(id: string): Play | undefined {\n  return PLAYS.find((p) => p.id === id);\n}\n\nexport function searchPlays(query: string): Play[] {\n  const q = query.trim().toLowerCase();\n  if (!q) return PLAYS;\n  return PLAYS.filter((p) => {\n    const hay = [p.name, p.definition, ...p.aliases, ...p.tags].join(' ').toLowerCase();\n    return hay.includes(q);\n  });\n}\n`,
);

console.log(`Generated ${plays.length} plays → catalog.ts / catalog.json`);
