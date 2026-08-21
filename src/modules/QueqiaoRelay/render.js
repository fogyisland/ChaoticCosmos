// vibecomos/src/modules/QueqiaoRelay/render.js
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';
import { attachOrbitControls } from '../_shared/orbitControls.js';
import { haloPosition } from '../../utils/haloOrbit.js';

export function createQueqiaoRenderer(el) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#08080c');
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
  camera.position.set(2.5, 2, 5);
  camera.lookAt(0, 0, 0);

  const host = createSceneHost(el, scene, camera, () => {});
  scene.add(new THREE.AmbientLight(0x404060, 0.6));
  const pLight = new THREE.PointLight(0xffffff, 1.5, 50);
  pLight.position.set(5, 3, 5);
  scene.add(pLight);

  // Earth
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 32, 32),
    new THREE.MeshStandardMaterial({ color: 0x3399ff, roughness: 0.4 }),
  );
  scene.add(earth);

  // Moon orbit ring (visualize moon's path around earth)
  const moonOrbit = new THREE.Mesh(
    new THREE.RingGeometry(1.92, 2.0, 96),
    new THREE.MeshBasicMaterial({ color: 0xb0b0c0, side: THREE.DoubleSide, transparent: true, opacity: 0.3 }),
  );
  moonOrbit.rotation.x = -Math.PI / 2;
  scene.add(moonOrbit);

  // Celestial sphere wireframe (3D scene reference)
  const celestialSphere = new THREE.Mesh(
    new THREE.SphereGeometry(4, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0x3344aa, wireframe: true, transparent: true, opacity: 0.12 }),
  );
  scene.add(celestialSphere);

  const { controls, setZoom } = attachOrbitControls(camera, host.renderer, [0, 0, 0]);

  // Moon
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 24, 24),
    new THREE.MeshStandardMaterial({ color: 0xb0b0c0, roughness: 0.7 }),
  );
  moon.position.set(2, 0, 0);
  scene.add(moon);

  // Queqiao satellite (small red sphere)
  const queqiao = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xff2442 }),
  );
  scene.add(queqiao);

  // Chang'e-4 lander on far side of moon
  const lander = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.06, 0.08, 12),
    new THREE.MeshStandardMaterial({ color: 0xffe080 }),
  );
  lander.position.set(2.18, 0, 0);
  scene.add(lander);

  // Beams: dashed shader line from earth<->queqiao<->lander
  // Use THREE.Line with DashedLineMaterial via Line2 for thicker look.
  function makeBeam(getA, getB, color) {
    const positions = new Float32Array(6);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.LineDashedMaterial({
      color,
      dashSize: 0.05,
      gapSize: 0.04,
      transparent: true,
      opacity: 0.9,
    });
    const line = new THREE.Line(geo, mat);
    scene.add(line);
    return {
      update() {
        const a = getA();
        const b = getB();
        positions[0] = a[0]; positions[1] = a[1]; positions[2] = a[2];
        positions[3] = b[0]; positions[4] = b[1]; positions[5] = b[2];
        geo.attributes.position.needsUpdate = true;
        line.computeLineDistances();
      },
      dispose() { geo.dispose(); mat.dispose(); scene.remove(line); },
    };
  }
  const earthBeam = makeBeam(
    () => [0, 0, 0],
    () => queqiao.position.toArray(),
    0xff5b7c,
  );
  const moonBeam = makeBeam(
    () => queqiao.position.toArray(),
    () => lander.position.toArray(),
    0xaef0ff,
  );

  function render(t) {
    const q = haloPosition({ A: 0.8, period: 5, zRatio: 0.3 }, t);
    queqiao.position.set(1 + q[0], q[1], q[2]);
    earthBeam.update();
    moonBeam.update();
    controls.update();
    host.renderer.render(scene, camera);
  }

  function dispose() {
    host.dispose();
    [earth, moon, queqiao, lander].forEach((m) => { m.geometry.dispose(); m.material.dispose(); });
    moonOrbit.geometry.dispose(); moonOrbit.material.dispose();
    celestialSphere.geometry.dispose(); celestialSphere.material.dispose();
    earthBeam.dispose();
    moonBeam.dispose();
    controls.dispose();
  }

  return { render, setZoom, dispose };
}