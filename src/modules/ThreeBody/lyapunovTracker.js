// vibecomos/src/modules/ThreeBody/lyapunovTracker.js
//
// Online estimate of the largest Lyapunov exponent via the Benettin
// "shadow trajectory" method: integrate a second copy of the 24-dim state
// with the same dynamics, watch its separation from the real trajectory
// grow, and periodically renormalise it back to a tiny fixed separation.
//
//   λ ≈ (1 / ΣΔt) · Σ ln(dₙ / d₀)
//
// A positive λ is the quantitative signature of chaos — it complements
// the existing "chaos slider" narrative with an actual number. The
// shadow orbit uses the exact same `stepThreeBody` (including COM
// normalisation and soft boundaries) so the estimate is comparable to
// the rendered trajectory.

import { NUM_STATE, stepThreeBody } from './physics.js';

const SEED_SEPARATION = 1e-5;   // d₀ in state-space units
const MIN_SEPARATION = 1e-12;   // guard against log(0)
const MAX_SEPARATION = 1e4;     // force renormalisation before overflow
const RENORM_INTERVAL = 1.0;    // simT between scheduled renormalisations
const SAMPLE_INTERVAL = 0.25;   // simT between sparkline samples
const HISTORY_LIMIT = 120;

function separation(a, b) {
  let sum = 0;
  for (let i = 0; i < NUM_STATE; i++) {
    const d = a[i] - b[i];
    sum += d * d;
  }
  return Math.sqrt(sum);
}

export function createLyapunovTracker() {
  const shadow = new Float64Array(NUM_STATE);
  let seeded = false;
  let currentD = SEED_SEPARATION;
  let logSum = 0;
  let elapsed = 0;
  let sinceRenorm = 0;
  let sinceSample = 0;
  let history = [];
  let lambda = 0;

  function reseed(current) {
    shadow.set(current);
    // Perturb one velocity component; normalizeCOM inside stepThreeBody
    // will redistribute it, but the direction is what matters.
    shadow[12] += SEED_SEPARATION;
    currentD = Math.max(MIN_SEPARATION, separation(current, shadow));
    seeded = true;
  }

  function update(state, params, dt) {
    if (!Number.isFinite(dt) || dt <= 0) return;
    if (!seeded) reseed(state);

    stepThreeBody(shadow, params, dt);

    const d = separation(state, shadow);
    if (!Number.isFinite(d) || d < MIN_SEPARATION) {
      // Numerical collapse — restart the measurement from this state.
      reseed(state);
      return;
    }

    logSum += Math.log(d / currentD);
    elapsed += dt;
    sinceRenorm += dt;
    sinceSample += dt;
    currentD = d;

    if (elapsed > 0) lambda = logSum / elapsed;

    if (d > MAX_SEPARATION || sinceRenorm >= RENORM_INTERVAL) {
      const factor = SEED_SEPARATION / d;
      for (let i = 0; i < NUM_STATE; i++) {
        shadow[i] = state[i] + (shadow[i] - state[i]) * factor;
      }
      currentD = SEED_SEPARATION;
      sinceRenorm = 0;
    }

    if (sinceSample >= SAMPLE_INTERVAL) {
      history.push(lambda);
      if (history.length > HISTORY_LIMIT) history.shift();
      sinceSample = 0;
    }
  }

  function getStats() {
    return {
      lambda,
      elapsed,
      samples: history.length,
      history: [...history],
    };
  }

  function reset() {
    seeded = false;
    logSum = 0;
    elapsed = 0;
    sinceRenorm = 0;
    sinceSample = 0;
    currentD = SEED_SEPARATION;
    lambda = 0;
    history = [];
  }

  return { update, getStats, reset };
}
