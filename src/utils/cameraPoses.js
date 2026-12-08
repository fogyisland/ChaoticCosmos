// vibecomos/src/utils/cameraPoses.js
//
// Canonical entry camera pose for every module. ModuleView captures the
// outgoing module's live pose, then eases the incoming module's camera in
// from it so switching modules feels like one continuous camera move
// instead of a hard cut.
//
// Numbers mirror each renderer's own default camera setup:
//   threebody    ThreeBody/render.js:14-15
//   solar        SolarSystem/render.js:82-84
//   rocket       RocketLaunch/render.js:23,309-311 (EARTH_ORBIT_DIST = 12)
//   queqiao      QueqiaoRelay/render.js:53
//   interstellar Interstellar/index.js:24-32
// The two π modules are Canvas2D overlays with no OrbitControls; their
// poses are kept so every id has a complete, documented table.

export const CAM_POSES = {
  landing: { position: [0, 0, 6], target: [0, 0, 0] },
  threebody: { position: [0, 175, 700], target: [0, 175, 0] },
  solar: { position: [0, 30, 8], target: [0, 0, 0] },
  rocket: { position: [15, 2.5, 6], target: [12, 0, 0] },
  queqiao: { position: [5.8, 1.9, 3.2], target: [4, 0, 0] },
  interstellar: { position: [0, 11, 17], target: [0, 0, 0] },
  mcarlo: { position: [0, 0, 6], target: [0, 0, 0] },
  polygonpi: { position: [0, 0, 6], target: [0, 0, 0] },
  buffonpi: { position: [0, 0, 6], target: [0, 0, 0] },
  collisionpi: { position: [0, 0, 6], target: [0, 0, 0] },
  seriespi: { position: [0, 0, 6], target: [0, 0, 0] },
  universe25: { position: [0, 0, 6], target: [0, 0, 0] },
};

export const CAMERA_ENTRANCE_SECONDS = 0.8;

/** @returns {{position:number[],target:number[]}|null} */
export function getCameraPose(moduleId) {
  return Object.prototype.hasOwnProperty.call(CAM_POSES, moduleId) ? CAM_POSES[moduleId] : null;
}

/**
 * @param {unknown} pose
 * @returns {{position:number[],target:number[]}|null} a validated copy
 */
export function normalizePose(pose) {
  if (!pose || typeof pose !== 'object') return null;
  const { position, target } = pose;
  if (!Array.isArray(position) || position.length !== 3) return null;
  if (!Array.isArray(target) || target.length !== 3) return null;
  if (!position.every(Number.isFinite) || !target.every(Number.isFinite)) return null;
  return { position: [...position], target: [...target] };
}

/**
 * Pure linear interpolation used by the entrance tween (the easing factor
 * is applied by the caller). Kept here so the pose contract is testable
 * without a WebGL context.
 */
export function lerpPose(from, to, k) {
  const a = normalizePose(from);
  const b = normalizePose(to);
  if (!a || !b) return null;
  const t = Math.min(1, Math.max(0, Number.isFinite(k) ? k : 0));
  return {
    position: a.position.map((v, idx) => v + (b.position[idx] - v) * t),
    target: a.target.map((v, idx) => v + (b.target[idx] - v) * t),
  };
}
