// vibecomos/src/modules/_shared/orbitControls.js
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { easeInOutCubic } from '../../utils/tween.js';
import { lerpPose, normalizePose } from '../../utils/cameraPoses.js';

// The most recently attached rig. Modules own their own camera/controls
// and tear them down on switch, but ModuleView needs the outgoing pose
// before that happens (and the incoming rig right after mount). Tracking
// the latest rig here keeps that handoff independent of each module's
// controller shape — no per-module API changes required.
let latestRig = null;

/** @returns {object|null} the most recently attached camera rig */
export function getActiveCameraRig() {
  return latestRig;
}

/** Drop the reference after a module unmounts (its controls are disposed). */
export function clearActiveCameraRig() {
  latestRig = null;
}

/**
 * Attach OrbitControls to a renderer canvas and a camera looking at `target`.
 * Exposes:
 *   - `controls` — the OrbitControls instance (for per-frame update() and
 *     dispose). Wheel zoom and drag-orbit work natively on the canvas.
 *   - `setZoom(multiplier)` scales camera distance from target. Pass the
 *     desired absolute zoom (1 = captured baseDistance) — successive
 *     calls compose as absolute, not relative.
 *   - `getPose()` / `applyPose()` / `tweenFromPose()` — module-switch camera
 *     handoff (position + target), driven by ModuleView.
 *
 * Wheel zoom on the canvas works natively; the slider is the canonical reset knob.
 */
export function attachOrbitControls(camera, renderer, target = [0, 0, 0]) {
  // A stale entrance tween from the previous module must never keep writing
  // into a disposed canvas after the handoff.
  if (latestRig && latestRig.cancelEntrance) latestRig.cancelEntrance();

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 0.2;
  // Three-Body scene is ~400 units across; its camera sits at ~(0,200,500)
  // → baseDistance ≈ 538. Old maxDistance=500 clamped zoom above 1.0.
  // 5000 leaves room for slider zoom (up to 3×) and wheel zoom-out across
  // every module without re-tuning.
  controls.maxDistance = 5000;
  controls.target.set(target[0], target[1], target[2]);

  // Touch tuning: 1 finger = rotate (default). 2 fingers = pan + zoom.
  // OrbitControls' TOUCH enum values are: ROTATE=0, PAN=1, DOLLY_PAN=2,
  // DOLLY_ROTATE=3. They're defined on OrbitControls itself, not on the
  // THREE namespace, so we use the raw integers here.
  controls.touches = {
    ONE: 0, // ROTATE
    TWO: 2, // DOLLY_PAN
  };
  controls.rotateSpeed = 0.7;
  controls.zoomSpeed = 0.9;
  controls.panSpeed = 0.7;

  const baseDistance = camera.position.distanceTo(controls.target);

  function setZoom(multiplier) {
    const dir = camera.position.clone().sub(controls.target);
    if (dir.lengthSq() < 1e-6) dir.set(0, 0, 1);
    dir.normalize();
    camera.position.copy(controls.target).add(dir.multiplyScalar(baseDistance * multiplier));
    controls.update();
  }

  let entranceRaf = null;

  function cancelEntrance() {
    if (entranceRaf !== null) {
      cancelAnimationFrame(entranceRaf);
      entranceRaf = null;
    }
  }

  function applyPose(pose) {
    const next = normalizePose(pose);
    if (!next) return;
    camera.position.set(next.position[0], next.position[1], next.position[2]);
    controls.target.set(next.target[0], next.target[1], next.target[2]);
    controls.update();
  }

  function getPose() {
    return {
      position: [camera.position.x, camera.position.y, camera.position.z],
      target: [controls.target.x, controls.target.y, controls.target.z],
    };
  }

  /**
   * Ease camera position + orbit target from the outgoing module's pose to
   * this module's canonical pose. Invalid/missing source poses snap.
   */
  function tweenFromPose(fromPose, toPose, durationSeconds = 0.8) {
    cancelEntrance();
    const to = normalizePose(toPose);
    if (!to) return;
    const from = normalizePose(fromPose);
    if (!from) {
      applyPose(to);
      return;
    }
    const duration = Number.isFinite(durationSeconds) && durationSeconds > 0
      ? durationSeconds
      : 0.8;
    const start = performance.now();
    function step(now) {
      const k = Math.min(1, (now - start) / (duration * 1000));
      const pose = lerpPose(from, to, easeInOutCubic(k));
      if (pose) {
        camera.position.set(pose.position[0], pose.position[1], pose.position[2]);
        controls.target.set(pose.target[0], pose.target[1], pose.target[2]);
        controls.update();
      }
      if (k < 1) entranceRaf = requestAnimationFrame(step);
      else entranceRaf = null;
    }
    entranceRaf = requestAnimationFrame(step);
  }

  const rig = { controls, setZoom, getPose, applyPose, tweenFromPose, cancelEntrance };
  latestRig = rig;
  return rig;
}
