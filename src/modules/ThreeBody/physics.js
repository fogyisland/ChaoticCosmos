// vibecomos/src/modules/ThreeBody/physics.js
import { rk4Step } from '../../utils/rk4.js';

export function initialState() {
  // P型相对初始：边长 1 等边，质量同，含 Z 偏移以打破平面对称
  const s = new Float64Array(18);
  s[0] = 1;           s[1] = 0;                     s[2] = 0.08;
  s[3] = -0.5;        s[4] = Math.sqrt(3)/2;        s[5] = -0.05;
  s[6] = -0.5;        s[7] = -Math.sqrt(3)/2;       s[8] = 0.12;
  // velocities give a roughly stable orbit with omega = sqrt(G*M_total)
  const M = 3;
  const w = Math.sqrt(M);
  s[9] = 0;                s[10] = 0.5;                  s[11] = 0.04;
  s[12] = -Math.sqrt(3)/2;  s[13] = -0.25;                s[14] = -0.03;
  s[15] = Math.sqrt(3)/2;   s[16] = -0.25;                s[17] = 0.06;
  return s;
}

export function makeDerivs(params) {
  return (state) => {
    const G = params.G;
    const m = params.masses;
    const sigma = params.sigma ?? 0;
    const d = new Float64Array(18);
    // velocities -> position derivatives
    for (let i = 0; i < 3; i++) {
      d[i*3 + 0] = state[9 + i*3 + 0];
      d[i*3 + 1] = state[9 + i*3 + 1];
      d[i*3 + 2] = state[9 + i*3 + 2];
    }
    // accelerations on each body from other two
    for (let i = 0; i < 3; i++) {
      let ax = 0, ay = 0, az = 0;
      for (let j = 0; j < 3; j++) {
        if (i === j) continue;
        const dx = state[i*3+0] - state[j*3+0];
        const dy = state[i*3+1] - state[j*3+1];
        const dz = state[i*3+2] - state[j*3+2];
        let r2 = dx*dx + dy*dy + dz*dz;
        // softening to avoid singularity
        r2 = r2 + 0.01;
        const r = Math.sqrt(r2);
        const inv3 = 1 / (r * r2);
        ax -= G * m[j] * dx * inv3;
        ay -= G * m[j] * dy * inv3;
        az -= G * m[j] * dz * inv3;
      }
      // chaotic perturbation from Lorenz-like field
      if (sigma) {
        const t = (state[0] + state[3] + state[6]) * 0.1;
        ax += sigma * Math.sin(t + i) * 0.01;
        ay += sigma * Math.cos(t + i * 1.3) * 0.01;
        az += sigma * Math.sin(t * 1.3 + i * 0.7) * 0.01;
      }
      d[9 + i*3 + 0] = ax;
      d[9 + i*3 + 1] = ay;
      d[9 + i*3 + 2] = az;
    }
    return d;
  };
}

export function stepThreeBody(state, params, dt) {
  rk4Step(makeDerivs(params), state, dt);
}
