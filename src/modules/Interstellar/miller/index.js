// vibecomos/src/modules/Interstellar/miller/index.js
// Miller's planet module — tidal-locked ocean world next to Gargantua.
// Body is the IcosahedronGeometry + ShaderMaterial from ocean.js; this
// file owns the runtime (uniform updates, param routing, dispose).
import * as THREE from 'three';
import { makeOceanSphere } from './ocean.js';
import { createStarfieldCubeMap } from '../shared/starfield.js';
import { createGargantuaSkySprite } from '../shared/gargantuaSky.js';
import { createPlanetSkySprite } from '../shared/planetSky.js';
import { bindOrbit, planetKeyFromName } from '../shared/orbitMotion.js';
import { createContextBanner } from '../shared/contextBanner.js';
import { TAB_CAMERAS } from '../shared/cameraPresets.js';
import { createNameSprite } from '../../_shared/nameSprite.js';

export async function createBody({ scene, camera, renderer }) {
  // Default tidal direction: +X (Gargantua is over there). The user can
  // override via setParam('tidalDirX/Y/Z', ...) to point the wave in
  // any direction; kept as a Vector3 uniform so it's tweakable.
  const tidalDir = new THREE.Vector3(1, 0, 0).normalize();

  const uniforms = {
    uTime: { value: 0 },
    uAmplitude: { value: 1.0 },
    uTidalDir: { value: tidalDir },
    // Default steepness: with radius=3 planet, a peak alignment of 1.0
    // becomes pow(1,3) = 1 → 1 world unit displacement. uTidalSteepness
    // scales that. 0.8 gives a 0.8-unit peak wall (~27% of the planet
    // radius) — visible as a dramatic silhouette without engulfing the
    // camera. Bump up to 1.5+ for "Interstellar trailer" look.
    uTidalSteepness: { value: 0.8 },
    uWaterColor: { value: new THREE.Color(0x4a8eb0) },
    uDeepColor: { value: new THREE.Color(0x0d2236) },
    uFoamColor: { value: new THREE.Color(0xeaf6fb) },
    uAccretionGlow: { value: new THREE.Color(0xffb066) },
    uBackground: { value: createStarfieldCubeMap(256) },
  };

  const sphere = makeOceanSphere(uniforms);
  scene.add(sphere);

  // Gargantua sits in the sky toward +X (matches uTidalDir — Miller is
  // tidally locked, so the BH is always over there). The sprite sits
  // mostly in +X but pulled deep into -Z so it lands inside the camera
  // frustum: from camera (0,3,14) looking at origin, anything at pure
  // +X is ~78° off-axis (FOV half-h is 33.5°). At (8, 5, -22) the
  // sprite is in the upper-right quadrant of the screen at NDC ≈
  // (0.35, 0.66) — comfortably in frame, with the +X sky direction
  // preserved so it reads as "Gargantua over there".
  //
  // Scale is derived from the actual orbital distance (~11 Rs in
  // PLANET_VIEWS.miller.pos), so the BH shadow appears at the correct
  // angular size (~10°) for Miller's orbit. The helper takes the
  // sprite position and computes cameraDist from the camera, so any
  // repositioning re-sizes the sprite correctly.
  const gargantuaSprite = createGargantuaSkySprite(
    new THREE.Vector3(8, 5, -22),
    camera,
    11.13,
  );
  scene.add(gargantuaSprite);

  // 另外两颗行星 —— 从 Miller 表面看天空,除了黑洞还有曼恩和爱德蒙斯。
  // 物理上曼恩 (~28 Rs) 在黑洞外侧,爱德蒙斯 (~43 Rs) 更远。
  // 这里只放艺术化的小光点,表示"夜空里还能看到这两颗",不严格按轨道几何摆。
  // 位置散落在 Gargantua 周围,避免被行星球体遮挡(NDC 必须显著偏离中心)。
  //
  // 行星公转:bindOrbit 把 sprite 绑到围绕 Gargantua 的圆周轨道上,
  // 起始半径/角度从 sprite 当前位置派生,运行时由 render(t) 调用
  // orb.update(t) 更新位置。Miller 自己不在数组里 (我们在 Miller 表面)。
  const millerOtherPlanets = [
    { name: '曼恩', color: 0xc6e8f0, pos: new THREE.Vector3(-6, 4, -18) },
    { name: '爱德蒙斯', color: 0xc8895a, pos: new THREE.Vector3(10, -2, -16) },
  ];
  const millerPlanetSprites = millerOtherPlanets.map((cfg) => {
    const sprite = createPlanetSkySprite(cfg.color, cfg.pos);
    scene.add(sprite);
    // 行星名字标签 —— sprite 父 scale=0.9,所以 label 用 (1.6, 1.7, 1)
    // 使 world scale ≈ 1.4 宽 / 1.5 高(刚好够"米勒星"三个字读清),
    // 不会像 Edmunds 那样被父 scale 放大到覆盖 body。
    const label = createNameSprite(cfg.name, '#dfe8f5');
    label.position.set(0, 1.7, 0);
    label.scale.set(1.6, 1.7, 1);
    sprite.add(label);
    return bindOrbit(sprite, gargantuaSprite.position, planetKeyFromName(cfg.name));
  });

  // Miller's planet is tidally locked — no planet spin. Visible motion
  // comes from the orbit camera. Distance 14 (with the planet at radius
  // 3 + ~0.8-unit tidal peak) gives the wave ~3.5 world units of headroom
  // on screen — comfortable framing for the iconic "wall on the horizon"
  // silhouette. Slight Y offset (3) looks down on the planet so the wave
  // silhouette reads as a curved wall, not a flat stripe.
  const cam = TAB_CAMERAS.miller;
  camera.position.set(cam.pos[0], cam.pos[1], cam.pos[2]);
  camera.lookAt(cam.target[0], cam.target[1], cam.target[2]);

  // 顶部 context banner —— 显示"你现在在 🌊 米勒星"
  const banner = createContextBanner(renderer, '🌊', '米勒星');

  let waveSpeedMul = 1;

  function render(t) {
    uniforms.uTime.value = t * waveSpeedMul;
    for (const orb of millerPlanetSprites) orb.update(t);
  }

  function setParam(k, v) {
    if (k === 'waveAmplitude') uniforms.uAmplitude.value = v;
    else if (k === 'waveSpeed') waveSpeedMul = v;
    else if (k === 'waterColor') uniforms.uWaterColor.value.set(v);
    else if (k === 'deepColor') uniforms.uDeepColor.value.set(v);
    else if (k === 'foamColor') uniforms.uFoamColor.value.set(v);
    else if (k === 'accretionGlow') uniforms.uAccretionGlow.value.set(v);
    else if (k === 'tidalSteepness') uniforms.uTidalSteepness.value = v;
    else if (k === 'tidalDirX') { tidalDir.x = v; tidalDir.normalize(); }
    else if (k === 'tidalDirY') { tidalDir.y = v; tidalDir.normalize(); }
    else if (k === 'tidalDirZ') { tidalDir.z = v; tidalDir.normalize(); }
  }

  function dispose() {
    scene.remove(sphere);
    sphere.geometry.dispose();
    sphere.material.dispose();
    scene.remove(gargantuaSprite);
    gargantuaSprite.material.dispose();
    gargantuaSprite.userData.texture.dispose();
    for (const orb of millerPlanetSprites) {
      scene.remove(orb.sprite);
      orb.sprite.material.dispose();
      orb.sprite.userData.texture.dispose();
      // label 是 sprite 的子节点,dispose 单独走
      for (const child of orb.sprite.children) {
        child.material?.dispose?.();
      }
    }
    uniforms.uBackground.value.dispose();
    banner.dispose();
  }

  return { render, dispose, setParam };
}