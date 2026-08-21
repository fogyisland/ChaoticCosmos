// vibecomos/src/modules/_shared/orbitControls.js
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/**
 * Attach OrbitControls to a renderer canvas and a camera looking at `target`.
 * Exposes a `setZoom(multiplier)` that scales camera distance from target.
 * multiplier=1 → captured initial distance; 2 → 2× farther; 0.5 → half as far.
 *
 * Wheel zoom on the canvas works natively; the slider is the canonical reset knob.
 */
export function attachOrbitControls(camera, renderer, target = [0, 0, 0]) {
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 0.2;
  controls.maxDistance = 500;
  controls.target.set(target[0], target[1], target[2]);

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
