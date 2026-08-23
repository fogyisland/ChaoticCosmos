// vibecomos/src/modules/_shared/orbitControls.js
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import * as THREE from 'three';

/**
 * Attach OrbitControls to a renderer canvas and a camera looking at `target`.
 * Exposes:
 *   - `setZoom(multiplier)` scales camera distance from target. Pass the
 *     desired absolute zoom (1 = captured baseDistance) — successive
 *     calls compose as absolute, not relative.
 *   - `pan(dx, dy)` translates camera+target in screen-space (positive dx
 *     = pan right in world units). Useful for "look around" buttons or
 *     keyboard arrows. Touch: 2-finger drag already pans natively.
 *   - `rotateY(rad)` yaws the camera around target by `rad` radians
 *     (positive = clockwise when viewed from above)
 *   - `resetView()` returns camera to the captured initial pose (target
 *     and baseDistance). Wire it to a "⊙ 归位" button.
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
  // Capture the initial camera offset direction so resetView() can return
  // the camera to exactly the captured pose, regardless of where the
  // module chose to put it. (ThreeBody sits at (0,175,700) looking at
  // (0,175,0) — offset is +Z, but other modules may differ.)
  const initialOffset = camera.position.clone().sub(controls.target);
  const _panOffset = new THREE.Vector3();

  function setZoom(multiplier) {
    const dir = camera.position.clone().sub(controls.target);
    if (dir.lengthSq() < 1e-6) dir.set(0, 0, 1);
    dir.normalize();
    camera.position.copy(controls.target).add(dir.multiplyScalar(baseDistance * multiplier));
    controls.update();
  }

  // Translate camera + target by a screen-space vector. dx > 0 pans right,
  // dy > 0 pans up. We move both camera and target together so the view
  // direction is preserved (this is what OrbitControls' built-in pan does
  // when screen-space-panning is enabled).
  function pan(dx, dy) {
    const distance = camera.position.distanceTo(controls.target);
    // Convert screen pixels (dx, dy) to world units. ~0.0025 per pixel at
    // unit distance gives a comfortable pan rate; scaled by distance so
    // far-out views still feel proportional.
    _panOffset.set(dx, dy, 0);
    _panOffset.multiplyScalar(distance * 0.0025);
    _panOffset.applyQuaternion(camera.quaternion);
    camera.position.add(_panOffset);
    controls.target.add(_panOffset);
    controls.update();
  }

  // Yaw the camera around target's vertical axis. Positive angle rotates
  // clockwise when viewed from above (i.e. scene appears to spin left).
  // We compute the offset from target, rotate it around world-Y, and
  // re-apply. Target stays fixed so the camera orbits, not translates.
  const _rotateOffset = new THREE.Vector3();
  function rotateY(rad) {
    _rotateOffset.copy(camera.position).sub(controls.target);
    _rotateOffset.applyAxisAngle(new THREE.Vector3(0, 1, 0), rad);
    camera.position.copy(controls.target).add(_rotateOffset);
    camera.lookAt(controls.target);
    controls.update();
  }

  // Reset camera to the captured initial pose: target back to the original
  // module target, distance back to baseDistance, camera back to its
  // initial offset. Used by the "⊙ 归位" button.
  function resetView() {
    controls.target.set(target[0], target[1], target[2]);
    camera.position.copy(controls.target).add(initialOffset);
    camera.lookAt(controls.target);
    controls.update();
  }

  return { controls, setZoom, pan, rotateY, resetView };
}