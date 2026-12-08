import { describe, expect, it } from 'vitest';
import { createLyapunovTracker } from './lyapunovTracker.js';
import { sectionCrossing, createPoincareTracker } from './poincareTracker.js';
import { initialState } from './physics.js';

const PARAMS = { G: 2500, planetMode: 'test', planetMass: 0.001 };
const DT = 0.05;

describe('ThreeBody / lyapunovTracker', () => {
  it('starts empty and ignores non-positive dt', () => {
    const tracker = createLyapunovTracker();
    expect(tracker.getStats()).toMatchObject({ lambda: 0, elapsed: 0, samples: 0 });
    tracker.update(initialState(0), PARAMS, 0);
    tracker.update(initialState(0), PARAMS, -1);
    expect(tracker.getStats().elapsed).toBe(0);
  });

  it('accumulates a finite exponent and bounded history over many substeps', () => {
    const tracker = createLyapunovTracker();
    const state = initialState(0);
    // Advance both the real trajectory and the shadow in lockstep, just as
    // index.js does. We do not assert the sign (a specific IC may be
    // regular) — only that the estimator stays finite and bounded.
    const derivs = { ...PARAMS };
    for (let step = 0; step < 200; step++) {
      tracker.update(state, derivs, DT);
    }
    const stats = tracker.getStats();
    expect(stats.elapsed).toBeCloseTo(200 * DT, 6);
    expect(Number.isFinite(stats.lambda)).toBe(true);
    expect(stats.samples).toBeGreaterThan(0);
    expect(stats.samples).toBeLessThanOrEqual(120);
    expect(stats.history.every(Number.isFinite)).toBe(true);
    expect(stats.history.every((v) => Math.abs(v) < 1e6)).toBe(true);
  });

  it('reset clears all state and allows a fresh measurement', () => {
    const tracker = createLyapunovTracker();
    const state = initialState(0);
    for (let step = 0; step < 30; step++) tracker.update(state, PARAMS, DT);
    expect(tracker.getStats().elapsed).toBeGreaterThan(0);
    tracker.reset();
    expect(tracker.getStats()).toMatchObject({ lambda: 0, elapsed: 0, samples: 0 });
    tracker.update(state, PARAMS, DT);
    expect(tracker.getStats().elapsed).toBeCloseTo(DT, 6);
  });
});

describe('ThreeBody / sectionCrossing', () => {
  it('interpolates an upward crossing', () => {
    expect(sectionCrossing({ x: 0, y: 0, z: -1 }, { x: 2, y: 4, z: 1 }))
      .toEqual({ x: 1, y: 2, t: 0.5 });
  });

  it('interpolates a downward crossing', () => {
    const hit = sectionCrossing({ x: 10, y: 20, z: 2 }, { x: 4, y: 8, z: -2 });
    expect(hit.t).toBeCloseTo(0.5, 6);
    expect(hit.x).toBeCloseTo(7, 6);
    expect(hit.y).toBeCloseTo(14, 6);
  });

  it('ignores non-crossings and degenerate segments', () => {
    expect(sectionCrossing({ x: 0, y: 0, z: 1 }, { x: 1, y: 1, z: 2 })).toBeNull();
    expect(sectionCrossing({ x: 0, y: 0, z: 0 }, { x: 1, y: 1, z: 0 })).toBeNull();
    expect(sectionCrossing(null, { x: 0, y: 0, z: 0 })).toBeNull();
  });
});

describe('ThreeBody / poincareTracker', () => {
  it('records crossings and caps the ring buffer', () => {
    const tracker = createPoincareTracker({ maxPoints: 3 });
    const state = new Float64Array(24);
    // Body 3 position lives at indices 9..11. Walk z upward then downward
    // repeatedly so every other sub-step is a crossing.
    for (let step = 0; step < 20; step++) {
      state[9] = step;
      state[10] = step * 2;
      state[11] = (step % 2 === 0 ? -1 : 1) * 1.5;
      tracker.update(state, step * DT);
    }
    const points = tracker.getPoints();
    expect(points.length).toBe(3);
    expect(points.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y))).toBe(true);
  });

  it('reset drops points and the previous sample', () => {
    const tracker = createPoincareTracker();
    const state = new Float64Array(24);
    state[11] = -1;
    tracker.update(state, 0);
    state[11] = 1;
    tracker.update(state, DT);
    expect(tracker.getPoints().length).toBe(1);
    tracker.reset();
    expect(tracker.getPoints().length).toBe(0);
    // Without a previous sample there must be no spurious crossing.
    tracker.update(state, DT * 2);
    expect(tracker.getPoints().length).toBe(0);
  });
});
