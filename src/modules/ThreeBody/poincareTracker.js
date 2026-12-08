// vibecomos/src/modules/ThreeBody/poincareTracker.js
//
// Poincaré section of the planet's trajectory through the z = 0 plane of
// the centre-of-mass frame (state is COM-normalised every RK4 substep).
// Every sign change is linearly interpolated to sub-step precision and
// kept in a bounded ring buffer, which is exactly what a section plot
// needs: a cloud of (x, y) crossing points rather than a continuous line.

const DEFAULT_MAX_POINTS = 1200;

/**
 * Pure intersection helper — exported so the interpolation contract can
 * be unit-tested without driving a simulation.
 *
 * @param {{x:number,y:number,z:number}} prev
 * @param {{x:number,y:number,z:number}} curr
 * @returns {{x:number,y:number,t:number}|null} crossing at z=0, or null
 */
export function sectionCrossing(prev, curr) {
  if (!prev || !curr) return null;
  const crossedUp = prev.z <= 0 && curr.z > 0;
  const crossedDown = prev.z > 0 && curr.z <= 0;
  if (!crossedUp && !crossedDown) return null;
  const denom = curr.z - prev.z;
  if (!Number.isFinite(denom) || Math.abs(denom) < 1e-15) return null;
  const k = -prev.z / denom;
  const x = prev.x + (curr.x - prev.x) * k;
  const y = prev.y + (curr.y - prev.y) * k;
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  return { x, y, t: k };
}

export function createPoincareTracker(options = {}) {
  const maxPoints = Number.isInteger(options.maxPoints) && options.maxPoints > 0
    ? options.maxPoints
    : DEFAULT_MAX_POINTS;
  // Layout: 4 bodies × 3 coords positions, then velocities. Body 3 = planet.
  const bodyIndex = Number.isInteger(options.bodyIndex) ? options.bodyIndex : 3;
  const planeIndex = Number.isInteger(options.planeIndex) ? options.planeIndex : 2;

  const points = [];
  let prev = null;

  function update(state, simT) {
    const base = bodyIndex * 3;
    const x = state[base];
    const y = state[base + 1];
    const z = state[base + planeIndex];
    const curr = { x, y, z };
    if (prev) {
      const hit = sectionCrossing(prev, curr);
      if (hit) {
        points.push({ x: hit.x, y: hit.y, t: simT });
        if (points.length > maxPoints) points.shift();
      }
    }
    prev = curr;
  }

  function getPoints() {
    return points;
  }

  function reset() {
    points.length = 0;
    prev = null;
  }

  return { update, getPoints, reset };
}
