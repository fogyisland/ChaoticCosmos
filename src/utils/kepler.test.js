import { describe, it, expect } from 'vitest';
import { orbitalState } from './kepler.js';

describe('orbitalState', () => {
  it('circular orbit returns unit radius on x at t=0', () => {
    const [x, y, z] = orbitalState({ a: 1, e: 0, period: 1 }, 0);
    expect(x).toBeCloseTo(1, 9);
    expect(y).toBeCloseTo(0, 9);
    expect(z).toBeCloseTo(0, 9);
  });

  it('returns periapsis at t=0 for elliptical orbit', () => {
    // at t=0, true anomaly f=0, r = a(1-e), theta = 0
    const a = 2, e = 0.5;
    const [x, y] = orbitalState({ a, e, period: 1 }, 0);
    expect(x).toBeCloseTo(a * (1 - e), 9);
    expect(y).toBeCloseTo(0, 9);
  });

  it('quarter period puts planet at apside upper', () => {
    const a = 2, e = 0.5;
    const period = 1;
    const [x, y] = orbitalState({ a, e, period }, period / 4);
    expect(x).toBeCloseTo(a * (1 + e) * Math.cos(Math.PI / 2), 6);
    expect(y).toBeCloseTo(a * (1 + e) * Math.sin(Math.PI / 2), 6);
  });
});
