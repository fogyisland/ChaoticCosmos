import { describe, it, expect } from 'vitest';
import { stepThreeBody, initialState, totalEnergy, MASSES, normalizeCOM, makeDerivs } from './physics.js';
import { rk4Step } from '../../utils/rk4.js';

describe('stepThreeBody', () => {
  it('state has length 24 (4 bodies x 6 state vars)', () => {
    const s = initialState();
    expect(s.length).toBe(24);
  });

  it('uses the hierarchical 2+1 mass layout [100, 100, 60, 0.001]', () => {
    expect(Array.from(MASSES)).toEqual([100, 100, 60, 0.001]);
  });

  it('energy approx preserved by RK4 + gravity over a short horizon', () => {
    // Drives the integrator directly (without normalizeCOM) so the test
    // isolates the RK4 + gravity error. Production stepThreeBody adds a
    // COM-velocity subtraction every substep, which deliberately removes
    // the unobservable bulk-motion KE; that's correct physics, but it
    // would show up as energy drift in this test.
    const params = { G: 1000 };
    let state = initialState();
    const e0 = totalEnergy(state, params.G);
    for (let i = 0; i < 100; i++) rk4Step(makeDerivs(params), state, 0.05);
    const e1 = totalEnergy(state, params.G);
    // RK4 + softening: 1% tolerance over 100 steps at dt=0.05 (sim t = 5).
    expect(Math.abs((e1 - e0) / e0)).toBeLessThan(0.01);
  });

  it('normalizeCOM shifts every body so the mass-weighted COM sits at the origin', () => {
    const m = [100, 100, 60, 0.001];
    // Place the masses so COM = (5, 0, 0) exactly:
    //   (100*4 + 100*4 + 60*4 + 0.001*X) / 260.001 = 5
    //   → 400 + 400 + 240 + 0.001*X = 1300.005
    //   → 0.001*X = 260.005  → X = 260005
    const state = new Float64Array(24);
    state[0] = 4;  state[1] = 0; state[2] = 0;          // StarA
    state[3] = 4;  state[4] = 0; state[5] = 0;          // StarB
    state[6] = 4;  state[7] = 0; state[8] = 0;          // StarC
    state[9] = 260005; state[10] = 0; state[11] = 0;    // Planet (massless for COM purposes)
    // Same kind of skew for velocities — COM-velocity (5, 0, 0)
    state[12] = 5; state[13] = 0; state[14] = 0;
    state[15] = 5; state[16] = 0; state[17] = 0;
    state[18] = 5; state[19] = 0; state[20] = 0;
    state[21] = 5; state[22] = 0; state[23] = 0;
    // Sanity: COM really is (5, 0, 0)
    const M = m[0] + m[1] + m[2] + m[3];
    const comX = (m[0] * state[0] + m[1] * state[3] + m[2] * state[6] + m[3] * state[9]) / M;
    expect(comX).toBeCloseTo(5, 4);
    normalizeCOM(state);
    // Compute new COM (positions) and verify it's zero
    const sx = m[0] * state[0] + m[1] * state[3] + m[2] * state[6] + m[3] * state[9];
    const sy = m[0] * state[1] + m[1] * state[4] + m[2] * state[7] + m[3] * state[10];
    const sz = m[0] * state[2] + m[1] * state[5] + m[2] * state[8] + m[3] * state[11];
    expect(sx / M).toBeCloseTo(0, 6);
    expect(sy / M).toBeCloseTo(0, 6);
    expect(sz / M).toBeCloseTo(0, 6);
  });

  it('no body escapes past r=10000 after 500 steps at production G', () => {
    // Soft boundary force + COM normalization should keep every body
    // comfortably inside the soft-capped range. Smoke test for the
    // containment contract.
    const params = { G: 2500 };
    const state = initialState();
    for (let i = 0; i < 500; i++) stepThreeBody(state, params, 0.05);
    for (let i = 0; i < 4; i++) {
      const x = state[i * 3 + 0], y = state[i * 3 + 1], z = state[i * 3 + 2];
      expect(Math.hypot(x, y, z)).toBeLessThan(10000);
      expect(Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z)).toBe(true);
    }
  });
});