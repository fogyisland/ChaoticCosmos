import { describe, it, expect } from 'vitest';
import { haloPosition } from './haloOrbit.js';

describe('haloPosition', () => {
  it('returns origin at t=0', () => {
    const [x, y, z] = haloPosition({ A: 1, period: 1 }, 0);
    expect(x).toBeCloseTo(0, 9);
    expect(y).toBeCloseTo(0, 9);
    expect(z).toBeCloseTo(0, 9); // start at z=0 with z-amplitude ratio
  });

  it('returns y=A at quarter period', () => {
    const A = 1, period = 1;
    const [x, y, z] = haloPosition({ A, period }, period / 4);
    expect(y).toBeCloseTo(A, 6);
  });

  it('returns y=0 at half period', () => {
    const A = 1, period = 1;
    const [, y] = haloPosition({ A, period }, period / 2);
    expect(y).toBeCloseTo(0, 6);
  });
});
