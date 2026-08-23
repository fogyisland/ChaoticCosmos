// vibecomos/src/modules/RocketLaunch/earthTexture.js
// Procedurally generated Earth texture. Uses value-noise FBM (no
// external deps) to paint continents, ocean depth, biomes, and polar
// ice into a 1024×512 equirectangular CanvasTexture. Wraps cleanly
// around a sphere on the U axis.
import * as THREE from 'three';

const W = 1024;
const H = 512;

// Classic fract-sin hash. Cheap, deterministic, no external deps.
// Different `seed` shifts the hash so we can layer independent noise
// channels (continents vs. climate vs. warp).
function hash2(ix, iy, seed = 0) {
  const s = Math.sin(ix * 127.1 + iy * 311.7 + seed * 51.3) * 43758.5453;
  return s - Math.floor(s);
}

function fade(t) {
  return t * t * (3 - 2 * t);
}

// 2D value noise — bilinearly interpolated between 4 corner hashes
// with a smoothstep on the fractional offsets.
function valueNoise(x, y, seed = 0) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);
  const ux = fade(fx);
  const uy = fade(fy);
  return (
    a * (1 - ux) * (1 - uy) +
    b * ux * (1 - uy) +
    c * (1 - ux) * uy +
    d * ux * uy
  );
}

// Fractal Brownian Motion — sums `octaves` of value noise, halving
// amplitude and doubling frequency each pass. Gives natural-looking
// fractal terrain without external libs.
function fbm(x, y, octaves, seed) {
  let total = 0;
  let amp = 1;
  let freq = 1;
  let maxAmp = 0;
  for (let i = 0; i < octaves; i++) {
    total += valueNoise(x * freq, y * freq, seed + i) * amp;
    maxAmp += amp;
    amp *= 0.5;
    freq *= 2;
  }
  return total / maxAmp;
}

// RGB mix helper — keeps the coloring code below readable.
function mix(a, b, t) {
  return [
    a[0] * (1 - t) + b[0] * t,
    a[1] * (1 - t) + b[1] * t,
    a[2] * (1 - t) + b[2] * t,
  ];
}

export function createEarthTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(W, H);
  const data = img.data;

  // Biome palettes. RGB triplets — chosen to read as "Earth" at a
  // glance: deep blue ocean, mid-blue shallow, green forest, tan
  // desert/tundra, grey rock, white ice.
  const DEEP_OCEAN    = [ 12,  38,  82];
  const SHALLOW_OCEAN = [ 38,  92, 138];
  const COAST         = [ 70, 130, 160];
  const FOREST        = [ 56, 102,  56];
  const GRASSLAND     = [118, 142,  72];
  const SAVANNA       = [156, 152,  86];
  const DESERT        = [196, 174, 118];
  const TUNDRA        = [138, 132, 118];
  const ROCK          = [148, 142, 138];
  const SNOW          = [232, 238, 244];
  const ICE           = [244, 248, 252];

  for (let y = 0; y < H; y++) {
    const v = y / H;
    const lat = (v - 0.5) * Math.PI;
    const absLat = Math.abs(lat);

    for (let x = 0; x < W; x++) {
      const u = x / W;

      // Spherical projection correction. Plain (u,v) in equirectangular
      // squashes noise near the poles; using sin(lat) keeps continents
      // proportionally sized relative to the equator.
      const sx = u * 3.5;
      const sy = Math.sin(lat) * 3.5;

      // Domain warp — bend the continent mask with a low-freq noise so
      // coastlines aren't just FBM blobs. Two independent warps for x/y.
      const warpX = fbm(sx * 0.6 + 50, sy * 0.6, 3, 7) * 0.7;
      const warpY = fbm(sx * 0.6 + 80, sy * 0.6 + 30, 3, 13) * 0.7;
      const land = fbm(sx + warpX + 12, sy + warpY + 12, 6, 21);

      // Climate noise drives biome (forest vs desert vs tundra).
      const climate = fbm(u * 8 + 200, v * 8 + 200, 4, 33);
      // Detail noise — small-scale variation within a biome.
      const detail = fbm(u * 24, v * 24, 3, 99) * 0.25;

      let rgb;

      if (absLat > 1.22) {
        // Polar cap (>70° lat) — ice with subtle tonal variation
        rgb = ICE;
        const polarShade = 0.92 + climate * 0.08;
        rgb = [rgb[0] * polarShade, rgb[1] * polarShade, rgb[2] * polarShade];
      } else if (land > 0.5) {
        // Land — biome by latitude, with detail
        const altitude = (land - 0.5) * 2; // 0..1 above sea
        let base;

        if (absLat < 0.25) {
          // Tropical band — mix of rainforest and savanna
          base = climate < 0.45 ? FOREST : mix(GRASSLAND, SAVANNA, climate);
          if (climate > 0.75) base = DESERT; // Sahara-style
        } else if (absLat < 0.55) {
          // Temperate — grassland, occasional desert
          base = climate < 0.35 ? FOREST : climate > 0.75 ? DESERT : GRASSLAND;
        } else if (absLat < 0.85) {
          // Subarctic — tundra to grassland
          base = mix(TUNDRA, GRASSLAND, climate);
        } else {
          // Subpolar — mostly tundra with rock
          base = climate > 0.6 ? ROCK : TUNDRA;
        }

        // Detail variation
        base = [
          Math.max(0, Math.min(255, base[0] + detail * 30)),
          Math.max(0, Math.min(255, base[1] + detail * 30)),
          Math.max(0, Math.min(255, base[2] + detail * 30)),
        ];

        // High altitude → rocky mountains → snow line
        if (altitude > 0.45) {
          const t = Math.min(1, (altitude - 0.45) / 0.55);
          base = mix(base, ROCK, t * 0.7);
        }
        if (altitude > 0.75) {
          const t = (altitude - 0.75) / 0.25;
          base = mix(base, SNOW, t);
        }
        rgb = base;
      } else {
        // Ocean — depth determines color
        const depth = (0.5 - land) * 2; // 0..1
        if (depth < 0.15) {
          // Coastal — sandy tint near shoreline
          rgb = mix(COAST, SHALLOW_OCEAN, depth / 0.15);
        } else {
          rgb = mix(SHALLOW_OCEAN, DEEP_OCEAN, Math.min(1, (depth - 0.15) / 0.6));
        }
      }

      const idx = (y * W + x) * 4;
      data[idx]     = rgb[0];
      data[idx + 1] = rgb[1];
      data[idx + 2] = rgb[2];
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// Cloud texture — same noise pipeline, drawn as soft white blobs on a
// transparent background. Drawn on a slightly larger sphere than the
// Earth for that "atmosphere above the surface" feel.
export function createCloudTexture() {
  const W = 1024;
  const H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(W, H);
  const data = img.data;

  for (let y = 0; y < H; y++) {
    const v = y / H;
    const lat = (v - 0.5) * Math.PI;
    const sy = Math.sin(lat) * 4;
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const sx = u * 4;
      // Higher-frequency noise + threshold gives wispy cloud shapes
      const n = fbm(sx + 300, sy + 300, 6, 51);
      const cloud = n > 0.55 ? (n - 0.55) / 0.45 : 0;
      const a = Math.min(1, cloud) * 220;
      const idx = (y * W + x) * 4;
      data[idx]     = 245;
      data[idx + 1] = 248;
      data[idx + 2] = 252;
      data[idx + 3] = a;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Night texture — city lights on a black background, sampled with the
// same continent mask as the day texture so geography lines up. Lights
// concentrate on land, biased toward temperate zones and coastlines.
// The night ShaderMaterial applies this additively on the unlit side.
//
// Population model:
//   - City density spikes where a high-frequency noise crosses a
//     threshold (gives scattered bright clusters, not a uniform glow).
//   - Coastal regions get an exponential boost — historical ports.
//   - Latitudinal falloff so equatorial/temperate regions dominate
//     and high latitudes fade out.
export function createNightTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(W, H);
  const data = img.data;

  for (let y = 0; y < H; y++) {
    const v = y / H;
    const lat = (v - 0.5) * Math.PI;
    const absLat = Math.abs(lat);

    for (let x = 0; x < W; x++) {
      const u = x / W;

      // Same continent mask as day texture (so lights only appear on land)
      const sx = u * 3.5;
      const sy = Math.sin(lat) * 3.5;
      const warpX = fbm(sx * 0.6 + 50, sy * 0.6, 3, 7) * 0.7;
      const warpY = fbm(sx * 0.6 + 80, sy * 0.6 + 30, 3, 13) * 0.7;
      const land = fbm(sx + warpX + 12, sy + warpY + 12, 6, 21);

      let intensity = 0;

      if (land > 0.5 && absLat < 1.22) {
        // Distance from coastline — exponential boost near shore
        const coast = land - 0.5;             // 0 at shore, ~0.5 deep inland
        const coastalBoost = Math.exp(-coast * 20);

        // High-freq noise gives city clusters
        const city = fbm(u * 28 + 500, v * 28 + 500, 5, 77);
        const cityMask = Math.max(0, city - 0.58) * 4;

        // Latitude: peak around 30–50°, tapers toward equator and poles
        const latFactor = Math.max(0, 1 - Math.pow(absLat / 1.22, 1.6));

        intensity = cityMask * latFactor * (0.25 + coastalBoost * 1.6);
        intensity = Math.min(1, intensity);
      }

      const idx = (y * W + x) * 4;
      // Warm sodium-vapor color (slightly orange-white)
      data[idx]     = Math.min(255, 255 * intensity);
      data[idx + 1] = Math.min(255, 215 * intensity);
      data[idx + 2] = Math.min(255, 130 * intensity);
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
