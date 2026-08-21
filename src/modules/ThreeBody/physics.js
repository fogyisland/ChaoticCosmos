// vibecomos/src/modules/ThreeBody/physics.js
import { rk4Step } from '../../utils/rk4.js';

const NUM_BODIES = 4;
export const NUM_STATE = 24; // 4 bodies x (3 pos + 3 vel)

// Fixed masses for the 2+1 hierarchical architecture.
// StarA + StarB = tight central binary (M=100 each).
// StarC = distant companion orbiting the AB barycenter (M=60).
// Planet = light test body perturbed by all three (M≈0).
export const MASSES = new Float64Array([100, 100, 60, 0.001]);

// Softening^2 prevents singularities when stars pass close. ε²=100 is large
// enough to keep gravitational acceleration bounded even at zero separation.
const SOFT2 = 100;

// User's exact initial conditions — hierarchical 2+1 binary + companion.
// Do not retune; these are tuned by the user to produce visible
// 恒纪元 (stable era) and 乱纪元 (chaotic era) alternations.
const BODIES = [
  { id: 'StarA',  x: -80, y:   0, z:  0, vx:   0, vy: -40, vz:   5, radius: 8 },
  { id: 'StarB',  x:  80, y:   0, z:  0, vx:   0, vy:  40, vz:  -5, radius: 8 },
  { id: 'StarC',  x:   0, y: 350, z: 30, vx: -25, vy:   0, vz:   0, radius: 6 },
  { id: 'Planet', x: -120, y:  0, z: 10, vx:   0, vy: -55, vz:  12, radius: 3 },
];

export function initialState() {
  const s = new Float64Array(NUM_STATE);
  for (let i = 0; i < NUM_BODIES; i++) {
    const b = BODIES[i];
    s[i * 3 + 0] = b.x;  s[i * 3 + 1] = b.y;  s[i * 3 + 2] = b.z;
    s[12 + i * 3 + 0] = b.vx; s[12 + i * 3 + 1] = b.vy; s[12 + i * 3 + 2] = b.vz;
  }
  return s;
}

export function makeDerivs(params) {
  const G = params.G;
  return (state) => {
    const d = new Float64Array(NUM_STATE);
    // velocities -> position derivatives
    for (let i = 0; i < NUM_BODIES; i++) {
      const vOff = 12 + i * 3;
      const pOff = i * 3;
      d[pOff + 0] = state[vOff + 0];
      d[pOff + 1] = state[vOff + 1];
      d[pOff + 2] = state[vOff + 2];
    }
    // all-pair gravity with softening
    for (let i = 0; i < NUM_BODIES; i++) {
      let ax = 0, ay = 0, az = 0;
      const ix = i * 3;
      const xi = state[ix + 0], yi = state[ix + 1], zi = state[ix + 2];
      for (let j = 0; j < NUM_BODIES; j++) {
        if (i === j) continue;
        const jx = j * 3;
        const dx = xi - state[jx + 0];
        const dy = yi - state[jx + 1];
        const dz = zi - state[jx + 2];
        const r2 = dx * dx + dy * dy + dz * dz + SOFT2;
        // a = -G*m*dr / r^3  =>  inv3 = 1 / (r * r2)
        const r = Math.sqrt(r2);
        const inv3 = 1 / (r * r2);
        const k = G * MASSES[j] * inv3;
        ax -= k * dx;
        ay -= k * dy;
        az -= k * dz;
      }
      d[12 + ix + 0] = ax;
      d[12 + ix + 1] = ay;
      d[12 + ix + 2] = az;
    }
    return d;
  };
}

export function stepThreeBody(state, params, dt) {
  rk4Step(makeDerivs(params), state, dt);
}

// NaN/Infinity guard. A genuine disruption (numerical blowup, body escaped
// to infinity) should recycle the demo to the initial configuration. The
// default scenario is stable, so this only triggers on edge cases.
const ESCAPED_R2 = 1e8; // ~10000 unit radius

export function isEscaped(state) {
  for (let i = 0; i < NUM_BODIES; i++) {
    const x = state[i * 3 + 0];
    const y = state[i * 3 + 1];
    const z = state[i * 3 + 2];
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return true;
    if (x * x + y * y + z * z > ESCAPED_R2) return true;
  }
  return false;
}

// Total energy (KE + PE) of the system. Used by tests + for diagnostics.
// PE uses the same softening as the dynamics so the figure matches the
// real conserved quantity under the softened potential.
export function totalEnergy(state, G) {
  let ke = 0, pe = 0;
  for (let i = 0; i < NUM_BODIES; i++) {
    const vx = state[12 + i * 3 + 0];
    const vy = state[12 + i * 3 + 1];
    const vz = state[12 + i * 3 + 2];
    ke += 0.5 * MASSES[i] * (vx * vx + vy * vy + vz * vz);
  }
  for (let i = 0; i < NUM_BODIES; i++) {
    const ix = i * 3;
    const xi = state[ix + 0], yi = state[ix + 1], zi = state[ix + 2];
    for (let j = i + 1; j < NUM_BODIES; j++) {
      const jx = j * 3;
      const dx = xi - state[jx + 0];
      const dy = yi - state[jx + 1];
      const dz = zi - state[jx + 2];
      const r2 = dx * dx + dy * dy + dz * dz + SOFT2;
      const r = Math.sqrt(r2);
      pe += (-G * MASSES[i] * MASSES[j]) / r;
    }
  }
  return ke + pe;
}
