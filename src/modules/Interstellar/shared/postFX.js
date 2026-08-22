// vibecomos/src/modules/Interstellar/shared/postFX.js
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import * as THREE from 'three';

/**
 * @param {THREE.WebGLRenderer} renderer
 * @param {THREE.Scene} scene
 * @param {THREE.Camera} camera
 * @returns {{ composer: EffectComposer, render: ()=>void,
 *             setBloom: (strength:number, radius:number, threshold:number)=>void,
 *             setEnabled: (b:boolean)=>void, dispose: ()=>void }}
 */
export function createComposer(renderer, scene, camera) {
  const size = new THREE.Vector2();
  renderer.getSize(size);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(size, 0.5, 0.6, 0.92);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  // WebGL2 spec: EffectComposer size 跟随 renderer
  function onResize() {
    renderer.getSize(size);
    composer.setSize(size.x, size.y);
    bloomPass.resolution = size;
  }
  window.addEventListener('resize', onResize);

  return {
    composer,
    render: () => composer.render(),
    setBloom(strength, radius, threshold) {
      bloomPass.strength = strength;
      bloomPass.radius = radius;
      bloomPass.threshold = threshold;
    },
    setEnabled(b) {
      bloomPass.enabled = b;
    },
    dispose() {
      window.removeEventListener('resize', onResize);
      composer.passes.forEach((p) => p.dispose?.());
    },
  };
}