// vibecomos/src/modules/ThreeBody/physics.js
import { rk4Step } from '../../utils/rk4.js';

const NUM_BODIES = 4;

export function initialState() {
  // 4-body system: heavy host planet at origin + 3 light chaotic bodies
  // in a roughly-circular orbit around it, with small 3D perturbations.
  const M_PLANET = 8;
  const R = 2.5;
  const G = 1;
  const v0 = Math.sqrt((G * M_PLANET) / R);
  const s = new Float64Array(24);
  // body 0 (planet): origin, stationary
  s[0] = 0; s[1] = 0; s[2] = 0;
  s[12] = 0; s[13] = 0; s[14] = 0;
  // body 1: angle 0
  s[3] = R;           s[4] = 0.08;  s[5] = 0;
  s[15] = 0;          s[16] = 0.04; s[17] = v0;
  // body 2: angle 2π/3
  const a2 = (2 / 3) * Math.PI;
  s[6] = R * Math.cos(a2);   s[7] = -0.05; s[8] = R * Math.sin(a2);
  s[18] = -v0 * Math.sin(a2); s[19] = 0.06; s[20] = v0 * Math.cos(a2);
  // body 3: angle 4π/3
  const a3 = (4 / 3) * Math.PI;
  s[9]  = R * Math.cos(a3);   s[10] = 0.05; s[11] = R * Math.sin(a3);
  s[21] = -v0 * Math.sin(a3); s[22] = -0.03; s[23] = v0 * Math.cos(a3);
  return s;
}

export function makeDerivs(params) {
  const G = params.G;
  const M_planet = params.M_planet ?? 8;
  const masses = [M_planet, 1, 1, 1];
  const sigma = params.sigma ?? 0;
  return (state) => {
    const d = new Float64Array(24);
    // velocities -> position derivatives
    for (let i = 0; i < NUM_BODIES; i++) {
      d[i * 3 + 0] = state[12 + i * 3 + 0];
      d[i * 3 + 1] = state[12 + i * 3 + 1];
      d[i * 3 + 2] = state[12 + i * 3 + 2];
    }
    // accelerations on each body from all others (all-pairs gravity)
    for (let i = 0; i < NUM_BODIES; i++) {
      let ax = 0, ay = 0, az = 0;
      for (let j = 0; j < NUM_BODIES; j++) {
        if (i === j) continue;
        const dx = state[i * 3 + 0] - state[j * 3 + 0];
        const dy = state[i * 3 + 1] - state[j * 3 + 1];
        const dz = state[i * 3 + 2] - state[j * 3 + 2];
        let r2 = dx * dx + dy * dy + dz * dz;
        // softening to avoid singularity
        r2 = r2 + 0.01;
        const r = Math.sqrt(r2);
        const inv3 = 1 / (r * r2);
        ax -= G * masses[j] * dx * inv3;
        ay -= G * masses[j] * dy * inv3;
        az -= G * masses[j] * dz * inv3;
      }
      // chaotic perturbation only on light bodies (not the planet)
      if (sigma && i > 0) {
        const t = (state[0] + state[3] + state[6]) * 0.1;
        ax += sigma * Math.sin(t + i) * 0.01;
        ay += sigma * Math.cos(t + i * 1.3) * 0.01;
        az += sigma * Math.sin(t * 1.3 + i * 0.7) * 0.01;
      }
      d[12 + i * 3 + 0] = ax;
      d[12 + i * 3 + 1] = ay;
      d[12 + i * 3 + 2] = az;
    }
    return d;
  };
}

export function stepThreeBody(state, params, dt) {
  rk4Step(makeDerivs(params), state, dt);
}
