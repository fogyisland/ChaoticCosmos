// vibecomos/src/modules/ThreeBody/flyingStarTracker.js
//
// Detects "飞星" — when a star appears to move rapidly across the planet's
// sky. We track each star's relative position to the planet over time, and
// report stars whose angular velocity (rad/s in the planet's frame) exceeds
// a threshold. Threshold calibrated for the scene scale: at distance 100,
// linear velocity 50 units/s projects to angular velocity ~0.5 rad/s.

const ANGULAR_VEL_THRESHOLD = 0.45; // rad/s — "肉眼可见的飞掠"
const MIN_DT = 0.01;                // skip frames with too-small dt
const MAX_HISTORY = 8;              // sliding window of recent samples

const STAR_NAMES = ['A', 'B', 'C'];

export function createFlyingStarTracker() {
  // Per-star history: array of { t, x, y, z } in planet-relative coords.
  const histories = [[], [], []];
  let prevResult = []; // last computed flyingStars, for stable UI display

  function update(state, now) {
    const px = state[9], py = state[10], pz = state[11];
    const flying = [];

    for (let i = 0; i < 3; i++) {
      const rx = state[i * 3 + 0] - px;
      const ry = state[i * 3 + 1] - py;
      const rz = state[i * 3 + 2] - pz;
      const hist = histories[i];

      // Push current sample (capped)
      hist.push({ t: now, x: rx, y: ry, z: rz });
      if (hist.length > MAX_HISTORY) hist.shift();

      // Need at least 2 samples with adequate dt
      if (hist.length < 2) continue;
      const a = hist[hist.length - 2];
      const b = hist[hist.length - 1];
      const dt = b.t - a.t;
      if (dt < MIN_DT) continue;

      const distA = Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z);
      const distB = Math.sqrt(b.x * b.x + b.y * b.y + b.z * b.z);
      if (distA < 1e-6 || distB < 1e-6) continue;

      // Angular change between consecutive samples
      const cosA = (a.x * b.x + a.y * b.y + a.z * b.z) / (distA * distB);
      const clamped = Math.max(-1, Math.min(1, cosA));
      const angle = Math.acos(clamped);
      const angularVel = angle / dt;

      if (angularVel > ANGULAR_VEL_THRESHOLD) {
        flying.push({
          id: `flyingStar${STAR_NAMES[i]}`,
          severity: 'severe',
          title: `飞星 ${STAR_NAMES[i]}`,
          emoji: '☄️',
          desc: `恒星 ${STAR_NAMES[i]} 相对行星视角的角速度达 ${angularVel.toFixed(2)} rad/s — 它正以肉眼可见的速度飞掠天幕，每秒跨越 ${(angularVel * 180 / Math.PI).toFixed(0)}° 的视角。`,
          angularVel,
        });
      }
    }

    prevResult = flying;
    return flying;
  }

  function getActive() {
    return prevResult;
  }

  function reset() {
    histories[0].length = 0;
    histories[1].length = 0;
    histories[2].length = 0;
    prevResult = [];
  }

  return { update, getActive, reset };
}