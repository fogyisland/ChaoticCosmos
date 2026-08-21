import { describe, it, expect } from 'vitest';
import { stepThreeBody, initialState, totalEnergy, MASSES } from './physics.js';

describe('stepThreeBody', () => {
  it('state has length 24 (4 bodies x 6 state vars)', () => {
    const s = initialState();
    expect(s.length).toBe(24);
  });

  it('uses the hierarchical 2+1 mass layout [100, 100, 60, 0.001]', () => {
    expect(Array.from(MASSES)).toEqual([100, 100, 60, 0.001]);
  });

  it('energy approx preserved over a short horizon', () => {
    const params = { G: 1000 };
    let state = initialState();
    const e0 = totalEnergy(state, params.G);
    for (let i = 0; i < 100; i++) stepThreeBody(state, params, 0.05);
    const e1 = totalEnergy(state, params.G);
    // RK4 + softening: 1% tolerance over 100 steps at dt=0.05 (sim t = 5).
    expect(Math.abs((e1 - e0) / e0)).toBeLessThan(0.01);
  });

});
