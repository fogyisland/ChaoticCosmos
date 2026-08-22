// vibecomos/src/modules/Interstellar/gargantua/index.js
import * as THREE from 'three';
import vertSrc from './blackhole.vert.glsl?raw';
import fragSrc from './blackhole.frag.glsl?raw';
import { createStarfieldCubeMap } from '../shared/starfield.js';
import { ACCRETION_DEFAULTS } from './accretion.js';

export async function createBody({ scene, camera, renderer }) {
  const RS = 1.0;
  const uniforms = {
    uResolution: { value: new THREE.Vector2() },
    uCameraPos: { value: camera.position.clone() },
    uCameraTarget: { value: new THREE.Vector3(0, 0, 0) },
    uRs: { value: RS },
    uSteps: { value: 96 },
    uStepSize: { value: 0.5 },
    uDiskThick: { value: ACCRETION_DEFAULTS.thickness },
    uDiskBright: { value: ACCRETION_DEFAULTS.brightness },
    uLensStrength: { value: 1.0 },
    uTime: { value: 0 },
    uStars: { value: createStarfieldCubeMap(256) },
  };

  const mat = new THREE.ShaderMaterial({
    vertexShader: vertSrc,
    fragmentShader: fragSrc,
    uniforms,
    depthWrite: false,
    depthTest: false,
  });

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  quad.frustumCulled = false;
  // 黑孔 quad 在每个 tab 独立场景;不依赖 perspective camera
  scene.add(quad);

  // 让 autoOrbit 缓慢绕黑洞转;off by default so the zoom slider works.
  let autoOrbit = false;
  const orbitRadius = 18;
  let orbitAngle = 0;

  function render(t) {
    uniforms.uTime.value = t;
    renderer.getSize(uniforms.uResolution.value);
    if (autoOrbit) {
      orbitAngle += 0.0008;
      camera.position.x = Math.cos(orbitAngle) * orbitRadius;
      camera.position.z = Math.sin(orbitAngle) * orbitRadius;
      camera.position.y = 0.6 + Math.sin(orbitAngle * 0.5) * 0.4;
      camera.lookAt(0, 0, 0);
    }
    uniforms.uCameraPos.value.copy(camera.position);
  }

  function setParam(k, v) {
    if (k === 'steps') uniforms.uSteps.value = v;
    else if (k === 'diskBrightness') uniforms.uDiskBright.value = v;
    else if (k === 'lensStrength') uniforms.uLensStrength.value = v;
    else if (k === 'diskThickness') uniforms.uDiskThick.value = v;
    else if (k === 'autoOrbit') autoOrbit = v;
  }

  function dispose() {
    scene.remove(quad);
    quad.geometry.dispose();
    mat.dispose();
    uniforms.uStars.value.dispose();
  }

  return { render, dispose, setParam };
}
