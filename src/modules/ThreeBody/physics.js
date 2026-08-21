// vibecomos/src/modules/ThreeBody/physics.js
import { rk4Step } from '../../utils/rk4.js';

const NUM_BODIES = 4;

// Planet mass is fixed and much lighter than the stars — it is a test particle
// with just enough mass to matter, never exposed as a UI parameter.
export const M_PLANET = 0.5;

// Reference star mass used to size the initial velocities. The live M_star
// slider changes the dynamics from this baseline, which is what makes the
// slider interesting to move.
const M_STAR_REF = 8;

export function initialState() {
  // Restricted 4-body system: 3 heavy stars tumbling chaotically around their
  // common barycentre + 1 light planet outside, perturbed by all three.
  //
  // Star speeds are set to the circular-balance value for an equal-mass
  // equilateral triangle, v = sqrt(G*M/(sqrt(3)*R)), scaled slightly below 1
  // and given a small out-of-plane wobble. The equal-mass triangle is
  // dynamically unstable, so this does not stay a triangle — it degenerates
  // into genuine chaotic tumbling, which is the point. Using a much smaller
  // speed instead makes the stars free-fall into an immediate slingshot and
  // the whole system disperses within a few seconds.
  const R = 1.4;
  const v = 0.95 * Math.sqrt(M_STAR_REF / (Math.sqrt(3) * R));
  const w = 0.3; // out-of-plane wobble scale
  const s = new Float64Array(24);
  // Star 1
  const t0 = 0;
  s[0]  = R * Math.cos(t0); s[1]  = 0;      s[2]  = R * Math.sin(t0);
  s[12] = -v * Math.sin(t0); s[13] = 0.32 * w; s[14] = v * Math.cos(t0);
  // Star 2 (120° offset)
  const a = (2 / 3) * Math.PI;
  s[3]  = R * Math.cos(a);  s[4]  = 0.04;   s[5]  = R * Math.sin(a);
  s[15] = -v * Math.sin(a); s[16] = -0.20 * w; s[17] = v * Math.cos(a);
  // Star 3 (240° offset)
  const b = (4 / 3) * Math.PI;
  s[6]  = R * Math.cos(b);  s[7]  = -0.06;  s[8]  = R * Math.sin(b);
  s[18] = -v * Math.sin(b); s[19] = 0.18 * w; s[20] = v * Math.cos(b);
  // Planet: light, well outside the star cluster so it initially sees the trio
  // as a single central mass, then gets visibly perturbed as the stars scatter.
  const pr = 10;
  s[9]  = pr;  s[10] = 0.4;  s[11] = 0;
  s[21] = 0;   s[22] = -0.02; s[23] = Math.sqrt((3 * M_STAR_REF) / pr);
  return s;
}

export function makeDerivs(params) {
  const G = params.G;
  const M_star = params.M_star ?? 8;
  const masses = [M_star, M_star, M_star, M_PLANET];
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
      // chaotic perturbation on every body — the planet benefits from chaos too
      if (sigma) {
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

// Three equal-mass stars in mutual chaotic motion always eject a member
// eventually (Chazy) — with these ICs and default M_star that happens around
// t ~ 107, and sooner at other masses, which would leave the viewport empty.
// Detect dispersal so the caller can recycle back to the initial configuration
// and keep the demo watchable.
const DISPERSED_RADIUS = 14;

export function isDispersed(state) {
  for (let i = 0; i < NUM_BODIES; i++) {
    const x = state[i * 3 + 0];
    const y = state[i * 3 + 1];
    const z = state[i * 3 + 2];
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return true;
    if (x * x + y * y + z * z > DISPERSED_RADIUS * DISPERSED_RADIUS) return true;
  }
  return false;
}
