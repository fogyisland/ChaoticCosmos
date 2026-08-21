import { describe, it, expect } from 'vitest';
import { rk4Step } from './rk4.js';

describe('rk4Step', () => {
  it('advances exponential decay e^(-t) correctly with dt=0.1', () => {
    const derivs = (s) => new Float64Array([-s[0]]);
    const s = new Float64Array([1]);
    const dt = 0.1;
    rk4Step(derivs, s, dt);
    expect(Math.abs(s[0] - Math.exp(-dt))).toBeLessThan(1e-4);
  });

  it('does not mutate input beyond in-place state', () => {
    const derivs = (s) => new Float64Array([s[1], -s[0]]);
    const s = new Float64Array([1, 0]);
    const dt = 0.01;
    rk4Step(derivs, s, dt);
    // s[0] should be ~ cos(dt), s[1] ~ -sin(dt)
    expect(Math.abs(s[0] - Math.cos(dt))).toBeLessThan(1e-4);
    expect(Math.abs(s[1] + Math.sin(dt))).toBeLessThan(1e-4);
  });
});
