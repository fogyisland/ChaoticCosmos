import { bezier3 } from '../../utils/bezier.js';
import { EDL_STATES, ROVER_STATES, tickStateMachine, modeAt } from './states.js';

// 控制点：以着陆点为 (1.95, 0, 0)；进入点 (-2, 9, 0)
const SEGMENTS = {
  entry:     { p0: [-2,    9,   0], p1: [-1.5,  6,    0], p2: [-0.8,  3.5,  0], p3: [0,     2,   0], thrust: 0, glow: 0.95 },
  parachute: { p0: [0,     2,   0], p1: [0.5,   2.3,  0.2], p2: [1.1,   2.0,  0.4], p3: [1.55,  1.7, 0.5], thrust: 0, glow: 0.4 },
  shield:    { p0: [1.55,  1.7, 0.5], p1: [1.7,   1.4,  0.4], p2: [1.78,  1.1,  0.2], p3: [1.84,  0.85, 0.0], thrust: 0, glow: 0.1 },
  retro:     { p0: [1.84,  0.85, 0], p1: [1.86,  0.6,  0.05], p2: [1.86, 0.45, 0.0 ],  p3: [1.86, 0.35, 0.0],  thrust: 1.4, glow: 0.1 },
  hover:     { p0: [1.86,  0.35, 0], p1: [1.90,  0.30, 0.05], p2: [1.92, 0.28, -0.05], p3: [1.94, 0.25, 0.0], thrust: 0.4, glow: 0 },
  descend:   { p0: [1.94,  0.25, 0], p1: [1.945, 0.15, 0.0], p2: [1.95, 0.07, 0.0],  p3: [1.95, 0.02, 0.0], thrust: 0.2, glow: 0 },
  land:      { p0: [1.95,  0.02, 0], p1: [1.95,  0,    0],   p2: [1.95, 0,    0],    p3: [1.95, 0,    0], thrust: 0, glow: 0 },
};

export function edlAt(time, speed = 1) {
  const t = time * speed;
  const state = tickStateMachine(EDL_STATES, t);
  const dur = state.to - state.from;
  const local = Math.max(0, Math.min(1, dur > 0 ? (t - state.from) / dur : 0));
  const seg = SEGMENTS[state.name];
  const pos = bezier3(seg.p0, seg.p1, seg.p2, seg.p3, local);
  return { pos, state, thrust: seg.thrust, glow: seg.glow };
}
