// vibecomos/src/modules/_shared/sceneHost.js
import * as THREE from 'three';

/**
 * @param {{clientWidth:number,clientHeight:number}} el
 * @param {THREE.Scene} scene
 * @param {THREE.Camera} camera
 * @param {(w:number,h:number)=>void} onResizeCb
 */
export function createSceneHost(el, scene, camera, onResizeCb) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(el.clientWidth, el.clientHeight);
  el.appendChild(renderer.domElement);

  if (camera.isPerspectiveCamera) {
    const aspect = el.clientWidth / el.clientHeight;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }

  let resizeBound = null;
  const onResize = () => {
    renderer.setSize(el.clientWidth, el.clientHeight);
    if (camera.isPerspectiveCamera) {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
    }
    onResizeCb?.(el.clientWidth, el.clientHeight);
  };
  resizeBound = onResize;

  const dispose = () => {
    if (resizeBound) window.removeEventListener('resize', resizeBound);
    if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    renderer.dispose();
  };

  window.addEventListener('resize', onResize);
  // Mobile rotation: iOS Safari fires `orientationchange` slightly before
  // the visual viewport updates. Listening for both keeps the canvas in
  // step with the address bar collapse that often follows.
  window.addEventListener('orientationchange', onResize);

  return { renderer, dispose, onResize };
}