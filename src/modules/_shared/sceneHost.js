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
  const width = Math.max(1, el.clientWidth);
  const height = Math.max(1, el.clientHeight);
  renderer.setSize(width, height);
  el.appendChild(renderer.domElement);

  if (camera.isPerspectiveCamera) {
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  const onResize = () => {
    const w = Math.max(1, el.clientWidth);
    const h = Math.max(1, el.clientHeight);
    renderer.setSize(w, h);
    if (camera.isPerspectiveCamera) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    onResizeCb?.(w, h);
  };

  const dispose = () => {
    window.removeEventListener('resize', onResize);
    window.removeEventListener('orientationchange', onResize);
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