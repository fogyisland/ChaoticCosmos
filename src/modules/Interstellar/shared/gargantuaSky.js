// vibecomos/src/modules/Interstellar/shared/gargantuaSky.js
// Procedural Gargantua "in the sky" sprite for the planet views.
//
// Miller is tidally locked to Gargantua, so the BH sits at a fixed
// direction in Miller's sky. Mann and Edmunds are far enough that the
// BH is small in their sky but still visible. Rather than rendering a
// second full raymarched quad, we synthesize a 2D CanvasTexture that
// captures the iconic look — asymmetric accretion disk with doppler
// beaming, photon ring, dark shadow — and put it on a Sprite that's
// always facing the camera.
//
// We use Sprite (not a billboarded Mesh) because Sprites ignore
// scene rotation and always face the camera, which is exactly what we
// want for a "celestial body in the sky" feel — no matter how the user
// rotates the planet view, Gargantua stays a clean disc.
//
// Angular sizing — the BH shadow has radius 1 Rs. The shadow's apparent
// angular size from a planet at orbital distance d (in Rs) is:
//   2 * atan(1 / d)
// so Miller (~11 Rs) sees ~10°, Mann (~28) sees ~4°, Edmunds (~43) sees
// ~2.6°. We use this to drive the sprite scale so the BH shadow ends
// up at the correct angular size in each scene.
import * as THREE from 'three';

function createGargantuaTexture(size = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  // Vertical squash factor for the disk plane (sin of inclination).
  // 0.55 gives a clearly visible "thin disc" feel without being so thin
  // that it disappears into a line. Photon ring and BH shadow get the
  // same squash so the silhouette reads as one coherent accretion system.
  const SQUASH = 0.55;

  // BH shadow takes up 18% of canvas radius (more than physically
  // accurate — about 6x what's true for ISCO at ~3 Rs — but a small
  // shadow looks like a dot at our view distances, not a hole in the
  // disk. Exaggerating it preserves the "Gargantua" silhouette at small
  // angular sizes where the user is far from BH).
  const BH_RADIUS = size * 0.18;
  // Disk extends to ~2.5x BH shadow radius (compact, readable).
  const DISK_OUTER = BH_RADIUS * 2.6;

  // === 1. Accretion disk (doppler-beamed, additive) ===
  const img = ctx.createImageData(size, size);
  const data = img.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x - cx) / DISK_OUTER;
      const dy = (y - cy) / DISK_OUTER;
      // Squashed ellipse
      const r2 = dx * dx + (dy / SQUASH) * (dy / SQUASH);
      if (r2 > 1.0) continue;

      const r = Math.sqrt(r2);
      // Radial brightness — peaks at inner edge (r=0), fades outward
      const radial = Math.pow(1.0 - r, 1.7);

      // Doppler beaming: cos(phi) projected to disk plane drives
      // brightness. Approaching side (+cos) much brighter than
      // receding (-cos). Asymmetric exponent so receding stays
      // visible but dim.
      const phi = Math.atan2(dy * SQUASH, dx);
      const cosPhi = Math.cos(phi);
      const doppler = cosPhi > 0
        ? Math.pow(1.0 + 0.7 * cosPhi, 3.0)
        : Math.pow(1.0 + 0.6 * cosPhi, 1.6);

      // Color: hot inner (white-yellow), cooler outer (orange-red).
      // Approaching side picks up a slight blue-white tint from the
      // beaming shifting the spectrum.
      const temp = 1.0 - r * 0.55;
      let cr = 1.0;
      let cg = 0.55 + 0.35 * temp;
      let cb = 0.18 + 0.55 * temp * (cosPhi > 0 ? 1.0 : 0.35);

      // Total intensity (clamped by canvas pixel math).
      const intensity = radial * doppler * 1.6;
      const idx = (y * size + x) * 4;
      data[idx + 0] = Math.min(255, Math.max(0, cr * intensity * 255));
      data[idx + 1] = Math.min(255, Math.max(0, cg * intensity * 255));
      data[idx + 2] = Math.min(255, Math.max(0, cb * intensity * 255));
      data[idx + 3] = Math.min(255, intensity * 255);
    }
  }
  ctx.putImageData(img, 0, 0);

  // === 2. Photon ring + warm halo around BH ===
  // Two passes: a tight bright ring at the BH silhouette edge and a
  // wider warm gradient halo just outside. Same squash factor so the
  // ring is an ellipse, matching the disk plane.
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalCompositeOperation = 'lighter';

  // Wide warm halo
  const haloGrad = ctx.createRadialGradient(0, 0, BH_RADIUS * 1.0, 0, 0, BH_RADIUS * 1.7);
  haloGrad.addColorStop(0, 'rgba(255, 200, 130, 0.55)');
  haloGrad.addColorStop(0.5, 'rgba(255, 140, 80, 0.30)');
  haloGrad.addColorStop(1, 'rgba(255, 80, 30, 0)');
  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(0, 0, BH_RADIUS * 1.7, 0, Math.PI * 2);
  ctx.fill();

  // Tight bright ring at the BH edge — squashed ellipse
  ctx.lineWidth = BH_RADIUS * 0.18;
  ctx.strokeStyle = 'rgba(255, 235, 190, 0.95)';
  ctx.beginPath();
  ctx.ellipse(0, 0, BH_RADIUS * 1.20, BH_RADIUS * 1.20 * SQUASH, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();

  // === 3. BH shadow — opaque dark ellipse ===
  // Using an ellipse (not circle) matches the disk plane squash so
  // the silhouette reads as one object. Slightly smaller than the
  // photon ring so the ring is visible around the shadow.
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(cx, cy, BH_RADIUS * 0.92, BH_RADIUS * 0.92 * SQUASH, 0, 0, Math.PI * 2);
  ctx.fill();

  return canvas;
}

// Compute sprite scale for a given orbital distance and camera-to-sprite
// distance. The BH shadow is 36% of sprite diameter (BH_RADIUS / canvas
// radius = 0.18 / 0.5 = 0.36), so for a target BH shadow angular size
// the sprite's overall angular size must be 1/0.36 ≈ 2.78x larger.
//
//   target_shadow_angular_size = 2 * atan(1 / orbitDistanceRs)
//   sprite_angular_size       = target_shadow_angular_size / 0.36
//   2 * atan(scale/2 / camDist) = sprite_angular_size
//   scale = 2 * camDist * tan(sprite_angular_size / 2)
function computeScale(orbitDistanceRs, cameraToSpriteDistance) {
  const BH_SHADOW_FRACTION = 0.36; // BH_RADIUS / canvas radius in createGargantuaTexture
  const targetShadowAngular = 2 * Math.atan(1 / orbitDistanceRs);
  const spriteAngular = targetShadowAngular / BH_SHADOW_FRACTION;
  return 2 * cameraToSpriteDistance * Math.tan(spriteAngular / 2);
}

/**
 * Create a Gargantua sprite sized for a planet at `orbitDistanceRs`
 * from the BH. The sprite is positioned at `spritePosition` and
 * scaled so the BH shadow has the correct angular size from that
 * camera-to-sprite distance.
 *
 * @param {THREE.Vector3} spritePosition - world position of the sprite
 * @param {THREE.Camera} camera - the camera (we use its position)
 * @param {number} orbitDistanceRs - distance from the planet to BH in Rs
 * @returns {THREE.Sprite}
 */
export function createGargantuaSkySprite(spritePosition, camera, orbitDistanceRs) {
  const tex = new THREE.CanvasTexture(createGargantuaTexture(512));
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;

  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sprite = new THREE.Sprite(mat);
  const camDist = spritePosition.distanceTo(camera.position);
  const scale = computeScale(orbitDistanceRs, camDist);
  sprite.scale.set(scale, scale, 1);
  sprite.position.copy(spritePosition);
  sprite.userData.texture = tex;
  return sprite;
}