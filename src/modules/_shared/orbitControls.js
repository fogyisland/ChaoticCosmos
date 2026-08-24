// vibecomos/src/modules/_shared/orbitControls.js
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/**
 * Attach OrbitControls to a renderer canvas and a camera looking at `target`.
 * Exposes:
 *   - `controls` — the OrbitControls instance (for per-frame update() and
 *     dispose). Wheel zoom and drag-orbit work natively on the canvas.
 *   - `setZoom(multiplier)` scales camera distance from target. Pass the
 *     desired absolute zoom (1 = captured baseDistance) — successive
 *     calls compose as absolute, not relative.
 *
 * Wheel zoom on the canvas works natively; the slider is the canonical reset knob.
 */
export function attachOrbitControls(camera, renderer, target = [0, 0, 0]) {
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

  return { controls, setZoom };
}