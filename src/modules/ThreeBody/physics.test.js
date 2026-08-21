import { describe, it, expect } from 'vitest';
import { stepThreeBody, initialState } from './physics.js';

describe('stepThreeBody', () => {
  it('energy approx preserved over a short horizon', () => {
    const params = { G: 1, masses: [1, 1, 1], sigma: 0 };
    let state = initialState();
    const e0 = totalEnergy(state, params);
    for (let i = 0; i < 100; i++) stepThreeBody(state, params, 0.005);
    const e1 = totalEnergy(state, params);
    expect(Math.abs((e1 - e0) / e0)).toBeLessThan(0.01);
  });
});

// 测试文件里的辅助函数
function totalEnergy(state, params) {
  const G = params.G;
  const m = params.masses;
  let ke = 0, pe = 0;
  const pos = [state.subarray(0,3), state.subarray(3,6), state.subarray(6,9)];
  const vel = [state.subarray(9,12), state.subarray(12,15), state.subarray(15,18)];
  for (let i = 0; i < 3; i++) {
    ke += 0.5 * m[i] * (vel[i][0]**2 + vel[i][1]**2 + vel[i][2]**2);
  }
  for (let i = 0; i < 3; i++) {
    for (let j = i+1; j < 3; j++) {
      const dx = pos[i][0]-pos[j][0];
      const dy = pos[i][1]-pos[j][1];
      const dz = pos[i][2]-pos[j][2];
      const r = Math.sqrt(dx*dx+dy*dy+dz*dz);
      pe += -G * m[i] * m[j] / r;
    }
  }
  return ke + pe;
}
