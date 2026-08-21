import { describe, it, expect } from 'vitest';
import { bezier3 } from './bezier.js';

describe('bezier3', () => {
  it('returns p0 at t=0', () => {
    const p = bezier3([0,0,0],[1,0,0],[2,0,0],[3,0,0], 0);
    expect(p).toEqual([0,0,0]);
  });
  it('returns p3 at t=1', () => {
    const p = bezier3([0,0,0],[1,0,0],[2,0,0],[3,0,0], 1);
    expect(p).toEqual([3,0,0]);
  });
  it('returns midpoint average at t=0.5 for collinear points', () => {
    const p = bezier3([0,0,0],[1,0,0],[2,0,0],[3,0,0], 0.5);
    expect(Math.abs(p[0] - 1.5)).toBeLessThan(1e-9);
    expect(p[1]).toBe(0);
    expect(p[2]).toBe(0);
  });
});
