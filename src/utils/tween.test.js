import { describe, it, expect } from 'vitest';
import { tween, easeInOutCubic } from './tween.js';

describe('tween', () => {
  it('easeInOutCubic is 0 at t=0 and 1 at t=1', () => {
    expect(easeInOutCubic(0)).toBe(0);
    expect(easeInOutCubic(1)).toBe(1);
  });

  it('monotonically increasing', () => {
    let prev = -1;
    for (let i = 0; i <= 10; i++) {
      const v = easeInOutCubic(i / 10);
      expect(v).toBeGreaterThanOrEqual(prev);
      prev = v;
    }
  });
});
