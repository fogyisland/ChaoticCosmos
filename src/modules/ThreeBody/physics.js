// vibecomos/src/modules/ThreeBody/physics.js
import { rk4Step } from '../../utils/rk4.js';

const NUM_BODIES = 4;
export const NUM_STATE = 24; // 4 bodies x (3 pos + 3 vel)

// Number of gravitational "stars" (bodies 0-2). The 4th body (index 3)
// is the planet, which can either be a passive test particle or a
// real gravitational body depending on planetMode.
const STARS = 3;

// Fixed masses for the 2+1 hierarchical architecture:
//   StarA + StarB = tight central binary (M=100 each)
//   StarC = distant companion orbiting the system (M=60)
//   Planet = light test body perturbed by all three (M≈0)
// No central black hole: containment is handled by the soft boundary
// force + center-of-mass normalization below (see applyContainment).
//
// The planet mass is the only dynamic value: the user can switch the
// planet mode at runtime (see makeDerivs below). The module-scope value
// here is the default — 'test' (M=0.001, no gravitational influence).
export const MASSES = new Float64Array([100, 100, 60, 0.001]);

// Softening^2 prevents singularities when bodies pass close.
// ε²=100 is fine for star-star pairs (tight binary close approaches stay
// bounded). For planet-star pairs the planet is M≈0 — without extra
// softening it can whip around a star at near-infinite acceleration and
// visually look "swallowed" inside the stellar sphere. ε²=400 caps the
// closest approach at sqrt(400)=20 units, which is star.radius(8) +
// planet.radius(3) + 9-unit gap.
const SOFT2 = 100;
const SOFT2_PLANET = 400;

// Tether mode — a soft "rope" force that pulls the planet toward the
// nearest star. Solves the visual problem of the test particle drifting
// off into space after a chaotic ejection event. Tuned so:
//
//   * d < TETHER_DEAD: tether is exactly zero (real orbital dynamics
//     inside the SOFT2_PLANET neighborhood are unaffected — close
//     encounters and slingshots play out naturally).
//   * d > TETHER_DEAD: F = K·(d - TETHER_DEAD) toward nearest star.
//     Grows linearly so the planet is dragged back firmly from far
//     away, but doesn't snap into the star.
//
// At the visualization boundary (d ≈ 500) the tether pull is ≈
// K · 400 = 5 units of acceleration. That's enough to overpower real
// gravity (G·M/d² ≈ 1 at d=500) and pull the planet back into the
// stellar group over a few sim seconds, but never so strong that it
// yanks the planet through a star.
const TETHER_DEAD = 100;   // tether inactive below this distance
const TETHER_K = 0.0125;   // accel per unit overshoot beyond TETHER_DEAD

function soft2(i, j) {
  if (i === 3 || j === 3) return SOFT2_PLANET;
  return SOFT2;
}

// Containment — replaces the old "hard boundary sphere with bounce"
// approach. Bodies never get a hard wall; instead two smooth, continuous
// effects keep everything on screen:
//
//   1) Soft radial inward force: beyond r=0.7·R a quadratic pull-back
//      toward the origin grows in. No discontinuity, no reflected
//      velocity, no "bounce off glass". The system can briefly stretch
//      out to r≈R before the pull becomes strong enough to drag a body
//      back; in practice this manifests as the outermost body slowly
//      decelerating and arcing inward rather than ricocheting.
//
//   2) Center-of-mass normalization: after every RK4 step we shift
//      every body's position so the system's mass-weighted COM sits at
//      the origin. This kills the slow drift the 3-body chaos would
//      otherwise accumulate over many minutes of sim time — and it
//      keeps the camera framing stable.
//
// The two complement each other: the soft force handles bodies that
// swing wide (chaotic ejecta, glancing slingshots); the COM shift
// handles the overall bulk drift the force can't.
const SOFT_BOUNDARY_R = 500;     // visualization scale (matches REF_SPHERE_RADIUS in render.js)
const SOFT_BOUNDARY_START = 0.7; // fraction of R where the force begins
const SOFT_BOUNDARY_K = 80;      // force scale; tuned so e.g. StarC at r≈350 feels ≈0 force, but a body reaching r≈500 feels a firm inward pull

// Apply COM normalization. Mutates state in place. With the BH gone,
// this is what keeps the system anchored visually at the origin.
export function normalizeCOM(state) {
  let totalM = 0, px = 0, py = 0, pz = 0, vx = 0, vy = 0, vz = 0;
  for (let i = 0; i < NUM_BODIES; i++) {
    const m = MASSES[i];
    totalM += m;
    px += m * state[i * 3 + 0];
    py += m * state[i * 3 + 1];
    pz += m * state[i * 3 + 2];
    vx += m * state[NUM_BODIES * 3 + i * 3 + 0];
    vy += m * state[NUM_BODIES * 3 + i * 3 + 1];
    vz += m * state[NUM_BODIES * 3 + i * 3 + 2];
  }
  const cx = px / totalM, cy = py / totalM, cz = pz / totalM;
  const cvx = vx / totalM, cvy = vy / totalM, cvz = vz / totalM;
  for (let i = 0; i < NUM_BODIES; i++) {
    state[i * 3 + 0] -= cx;
    state[i * 3 + 1] -= cy;
    state[i * 3 + 2] -= cz;
    state[NUM_BODIES * 3 + i * 3 + 0] -= cvx;
    state[NUM_BODIES * 3 + i * 3 + 1] -= cvy;
    state[NUM_BODIES * 3 + i * 3 + 2] -= cvz;
  }
}

// User's exact initial conditions — hierarchical 2+1 binary + companion.
// Do not retune; these are tuned to produce visible 恒纪元 (stable era)
// and 乱纪元 (chaotic era) alternations while the soft boundary keeps
// everything on screen.
const BODIES = [
  { id: 'StarA',  x: -80, y:   0, z:  0, vx:   0, vy: -40, vz:   5, radius: 8 },
  { id: 'StarB',  x:  80, y:   0, z:  0, vx:   0, vy:  40, vz:  -5, radius: 8 },
  { id: 'StarC',  x:   0, y: 350, z: 30, vx: -25, vy:   0, vz:   0, radius: 6 },
  { id: 'Planet', x: -120, y:  0, z: 10, vx:   0, vy: -55, vz:  12, radius: 3 },
];

// Magnitude of the random velocity perturbation applied at chaos=1.
// Tuned against the IC speed scale (StarC ≈ 25, planet ≈ 57): a 50-unit
// perturbation fully scrambles the orbits at chaos=1, while chaos=0.1
// adds a ~10% nudge that doesn't visibly change the qualitative
// behaviour but breaks the exact "same reset every time" determinism.
const CHAOS_MAX_PERTURB = 50;

export function initialState(chaos = 0) {
  const s = new Float64Array(NUM_STATE);
  const vOff = NUM_BODIES * 3;
  // Pre-compute one random vector per body. Pulling all the randoms
  // up-front keeps the per-body inner branch trivial and means each
  // reset gets a fresh independent perturbation (so chaos=0.5 twice in
  // a row produces two different ICs).
  const perturb = [];
  for (let i = 0; i < NUM_BODIES; i++) {
    if (chaos <= 0) {
      perturb.push([0, 0, 0]);
      continue;
    }
    // Uniformly distributed unit vector on the sphere via spherical
    // coordinates (sin/cos φ from a uniform u2 — this is the standard
    // inverse-CDF trick and avoids the pole-clustering bias).
    const u1 = Math.random();
    const u2 = Math.random();
    const theta = 2 * Math.PI * u1;
    const cosPhi = 2 * u2 - 1;
    const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));
    const r = chaos * CHAOS_MAX_PERTURB;
    perturb.push([
      r * sinPhi * Math.cos(theta),
      r * sinPhi * Math.sin(theta),
      r * cosPhi,
    ]);
  }
  for (let i = 0; i < NUM_BODIES; i++) {
    const b = BODIES[i];
    s[i * 3 + 0] = b.x;  s[i * 3 + 1] = b.y;  s[i * 3 + 2] = b.z;
    s[vOff + i * 3 + 0] = b.vx + perturb[i][0];
    s[vOff + i * 3 + 1] = b.vy + perturb[i][1];
    s[vOff + i * 3 + 2] = b.vz + perturb[i][2];
  }
  return s;
}

export function makeDerivs(params) {
  const G = params.G;
  // Planet mass is dynamic — defaults to the module-scope MASSES[3] if
  // the caller (typically tests) didn't set it.
  const planetMass = params.planetMass ?? MASSES[3];
  // Planet behaviour mode:
  //   'test'     — passive test particle (M=0.001-ish). Can drift off.
  //   'star'     — planet is a real gravitational body (M=5). It
  //                participates in the dance and can fling the stars.
  //   'tethered' — passive but pulled toward nearest star by an extra
  //                soft force. Visually stays in the stellar group.
  const planetMode = params.planetMode ?? 'test';
  // Cache the soft-boundary tuning as locals so the hot path doesn't
  // pay module-scope lookups. R and K live outside the closure so they
  // can be tweaked from tests if needed.
  const R = SOFT_BOUNDARY_R;
  const startR = SOFT_BOUNDARY_START * R;
  const spanR = R - startR;
  const K = SOFT_BOUNDARY_K;
  return (state) => {
    const d = new Float64Array(NUM_STATE);
    // velocities -> position derivatives
    const vOff = NUM_BODIES * 3;
    for (let i = 0; i < NUM_BODIES; i++) {
      d[i * 3 + 0] = state[vOff + i * 3 + 0];
      d[i * 3 + 1] = state[vOff + i * 3 + 1];
      d[i * 3 + 2] = state[vOff + i * 3 + 2];
    }
    // Tether mode needs to know where the planet is before we know
    // which star is nearest — precompute the nearest star index and
    // distance in a single pass over the three stars.
    let tetherNearestIdx = -1;
    let tetherD2 = 0;
    if (planetMode === 'tethered') {
      const px = state[9], py = state[10], pz = state[11];
      let bestD2 = Infinity;
      for (let s = 0; s < STARS; s++) {
        const dx = px - state[s * 3 + 0];
        const dy = py - state[s * 3 + 1];
        const dz = pz - state[s * 3 + 2];
        const dd = dx * dx + dy * dy + dz * dz;
        if (dd < bestD2) { bestD2 = dd; tetherNearestIdx = s; }
      }
      tetherD2 = bestD2;
    }
    // all-pair gravity with per-pair softening (see soft2() above)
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
        const r2 = dx * dx + dy * dy + dz * dz + soft2(i, j);
        // a = -G*m*dr / r^3  =>  inv3 = 1 / (r * r2)
        const r = Math.sqrt(r2);
        const inv3 = 1 / (r * r2);
        const mj = (j === 3) ? planetMass : MASSES[j];
        const k = G * mj * inv3;
        ax -= k * dx;
        ay -= k * dy;
        az -= k * dz;
      }
      // Tether pull (planet only). Zero inside TETHER_DEAD, then a
      // linear ramp toward the nearest star. Constant direction with
      // growing magnitude, so the planet smoothly curves back into the
      // stellar group rather than snapping.
      if (i === 3 && planetMode === 'tethered' && tetherNearestIdx >= 0) {
        const tetherD = Math.sqrt(tetherD2);
        if (tetherD > TETHER_DEAD) {
          const overshoot = tetherD - TETHER_DEAD;
          const fmag = TETHER_K * overshoot;
          const sx = state[tetherNearestIdx * 3 + 0];
          const sy = state[tetherNearestIdx * 3 + 1];
          const sz = state[tetherNearestIdx * 3 + 2];
          ax += fmag * (sx - xi) / tetherD;
          ay += fmag * (sy - yi) / tetherD;
          az += fmag * (sz - zi) / tetherD;
        }
      }
      // Soft boundary pull. Zero inside r=startR, smoothly growing to
      // K at r=R, then capped beyond R so a runaway body can't
      // experience an unbounded acceleration spike. The force is
      // always directed at the origin, so it never adds angular
      // momentum to the system.
      const rNow = Math.sqrt(xi * xi + yi * yi + zi * zi);
      if (rNow > startR) {
        const overshoot = Math.min(rNow - startR, spanR * 1.5) / spanR; // clamp at 1.5x
        const fmag = K * overshoot * overshoot;
        const invR = 1 / rNow;
        ax -= fmag * xi * invR;
        ay -= fmag * yi * invR;
        az -= fmag * zi * invR;
      }
      d[vOff + ix + 0] = ax;
      d[vOff + ix + 1] = ay;
      d[vOff + ix + 2] = az;
    }
    return d;
  };
}

export function stepThreeBody(state, params, dt) {
  rk4Step(makeDerivs(params), state, dt);
  // COM normalization runs after each substep so the slow center-of-mass
  // drift the 3-body chaos accumulates over time is removed continuously
  // (rather than only when the user notices the scene has wandered off).
  normalizeCOM(state);
}

// NaN/Infinity guard. A genuine disruption (numerical blowup) should
// recycle the demo to the initial configuration. The soft boundary +
// COM normalization should prevent bodies from ever reaching the
// escape threshold in practice, so this is a final safety net.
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
// real conserved quantity under the softened potential. The soft
// boundary force is NOT included here, so the reported energy will
// drift slowly as the boundary does work on the system — this is fine
// for diagnostic purposes but worth noting.
//
// planetMass is optional: defaults to MASSES[3] for the standard
// test-particle case. Pass a different value when computing energy
// under planetMode='star' so KE + PE use the same mass as the dynamics.
export function totalEnergy(state, G, planetMass = MASSES[3]) {
  const massFor = (i) => (i === 3) ? planetMass : MASSES[i];
  let ke = 0, pe = 0;
  const vOff = NUM_BODIES * 3;
  for (let i = 0; i < NUM_BODIES; i++) {
    const vx = state[vOff + i * 3 + 0];
    const vy = state[vOff + i * 3 + 1];
    const vz = state[vOff + i * 3 + 2];
    ke += 0.5 * massFor(i) * (vx * vx + vy * vy + vz * vz);
  }
  for (let i = 0; i < NUM_BODIES; i++) {
    const ix = i * 3;
    const xi = state[ix + 0], yi = state[ix + 1], zi = state[ix + 2];
    for (let j = i + 1; j < NUM_BODIES; j++) {
      const jx = j * 3;
      const dx = xi - state[jx + 0];
      const dy = yi - state[jx + 1];
      const dz = zi - state[jx + 2];
      const r2 = dx * dx + dy * dy + dz * dz + soft2(i, j);
      const r = Math.sqrt(r2);
      pe += (-G * massFor(i) * massFor(j)) / r;
    }
  }
  return ke + pe;
}