// vibecomos/src/modules/QueqiaoRelay/earth.js
// Procedural Earth surface for the Queqiao relay scene.
// Generates a Canvas-based equirectangular surface map by sampling 3D
// value-noise on the sphere, then exposes Three.js meshes (Earth +
// cloud layer + atmosphere shell + distant sun) wired with custom
// shaders that compute day/night from a fixed sun direction.
//
// All geometry is in scene-root units (Earth radius ≈ 0.5). The sun
// is a small bright sphere at SUN_DISTANCE in +X direction so the
// day/night terminator runs vertically through Earth when viewed from
// a camera at +Z — easy to read at a glance.

import * as THREE from 'three';
import { createSunMesh } from './sun.js';

// ---------- JS value noise ----------
// Cheap hash + smoothstep value noise + FBM. Same shape as the GLSL
// counterparts in Interstellar/shared/shaders.js so behavior lines up.
function hash3(x, y, z) {
  // 3D hash based on fract(sin(...)). Good enough for landmasses; we
  // don't need cryptographic noise, just stable pseudo-random.
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}

function smoothFade(t) {
  return t * t * (3 - 2 * t);
}

function valueNoise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = smoothFade(xf), v = smoothFade(yf), w = smoothFade(zf);

  const c000 = hash3(xi,     yi,     zi);
  const c100 = hash3(xi + 1, yi,     zi);
  const c010 = hash3(xi,     yi + 1, zi);
  const c110 = hash3(xi + 1, yi + 1, zi);
  const c001 = hash3(xi,     yi,     zi + 1);
  const c101 = hash3(xi + 1, yi,     zi + 1);
  const c011 = hash3(xi,     yi + 1, zi + 1);
  const c111 = hash3(xi + 1, yi + 1, zi + 1);

  const x00 = c000 + (c100 - c000) * u;
  const x10 = c010 + (c110 - c010) * u;
  const x01 = c001 + (c101 - c001) * u;
  const x11 = c011 + (c111 - c011) * u;
  const y0 = x00 + (x10 - x00) * v;
  const y1 = x01 + (x11 - x01) * v;
  return y0 + (y1 - y0) * w;
}

function fbm3(x, y, z, octaves = 5) {
  let v = 0, a = 0.5, f = 1;
  for (let i = 0; i < octaves; i++) {
    v += a * (valueNoise3(x * f, y * f, z * f) * 2 - 1); // map [0,1] → [-1,1]
    f *= 2.03; // slight non-power-of-two to break grid alignment
    a *= 0.5;
  }
  return v;
}

// ---------- Earth surface texture ----------
// Equirectangular (lng, lat) — SphereGeometry's built-in UV matches this.
// Land vs sea decided by FBM amplitude threshold; latitude further biases
// land (warm equatorial belt is more vegetated, cold poles get ice).
export function createEarthSurfaceTexture(W = 1024, H = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(W, H);
  const data = img.data;

  // Continent elevation field, sampled on the sphere surface. Two octaves
  // of FBM at low frequency give recognizable landmasses; a higher-freq
  // layer adds coastal detail / mountain ridges.
  function elevAt(lng, lat) {
    const cl = Math.cos(lat), sl = Math.sin(lat);
    const x = Math.cos(lng) * cl;
    const y = sl;
    const z = Math.sin(lng) * cl;
    const continents = fbm3(x * 1.5, y * 1.5, z * 1.5, 5);   // big shapes
    const detail = fbm3(x * 5.5 + 11, y * 5.5, z * 5.5, 3);   // coastlines
    return continents * 0.8 + detail * 0.2;
  }

  for (let py = 0; py < H; py++) {
    const v = py / H;             // 0 top = north pole, 1 bottom = south pole
    const lat = (0.5 - v) * Math.PI;
    const absLat = Math.abs(lat);

    for (let px = 0; px < W; px++) {
      const lng = (px / W - 0.5) * Math.PI * 2;

      const elev = elevAt(lng, lat);

      // Land vs sea split at elev ≈ 0. Above sea = land; below = ocean.
      // Slight latitude bias so the equator has more land (mimics Earth's
      // tropical continents) and high latitudes open into more ocean.
      const landBias = 0.08 - absLat * 0.04;
      const isLand = elev > landBias;

      // Sub-features derived from the same field.
      // Polar ice at |lat| > ~70° (≈ 1.22 rad). Slight noise so it's
      // not a perfectly circular cap.
      const iceNoise = valueNoise3(Math.cos(lng) * 4, absLat * 2.5, Math.sin(lng) * 4);
      const iceEdge = absLat > 1.22 - iceNoise * 0.15;
      const permanentIce = absLat > 1.40 - iceNoise * 0.1;

      let r, g, b;
      if (isLand) {
        if (permanentIce) {
          r = 235; g = 240; b = 248;
        } else if (iceEdge) {
          // Tundra — pale grey-green
          r = 195 + elev * 25; g = 200 + elev * 15; b = 185 + elev * 5;
        } else if (absLat < 0.35) {
          // Tropical — lush forest green
          const dryness = valueNoise3(Math.cos(lng) * 3, absLat * 2, Math.sin(lng) * 3);
          if (dryness > 0.55) {
            // Desert band
            r = 200 + elev * 30; g = 175 + elev * 25; b = 110 + elev * 20;
          } else {
            r = 60 + elev * 70; g = 110 + elev * 50; b = 50 + elev * 20;
          }
        } else if (absLat < 0.85) {
          // Temperate — green to brown
          r = 95 + elev * 80; g = 125 + elev * 35; b = 65 + elev * 15;
        } else {
          // Boreal — muted brown / grey
          r = 130 + elev * 30; g = 110 + elev * 20; b = 85 + elev * 10;
        }
      } else {
        // Ocean. Color varies with depth (= how far below land threshold)
        // and latitude (polar seas fade toward grey-white).
        if (absLat > 1.35) {
          // Sea ice at the poles
          r = 215; g = 225; b = 235;
        } else if (absLat > 1.10) {
          // Cold sub-polar sea
          const m = (absLat - 1.10) / 0.25;
          r = 30 + m * 180;
          g = 70 + m * 150;
          b = 120 + m * 110;
        } else {
          // Tropical / temperate ocean — depth = max(0, landBias - elev)
          const depth = Math.max(0, landBias - elev);
          const shallow = Math.exp(-depth * 6); // 1 near shore, 0 deep
          const deepR = 8, deepG = 28, deepB = 78;
          const shallowR = 35, shallowG = 110, shallowB = 170;
          r = deepR + (shallowR - deepR) * shallow;
          g = deepG + (shallowG - deepG) * shallow;
          b = deepB + (shallowB - deepB) * shallow;
        }
      }

      const i = (py * W + px) * 4;
      data[i] = Math.min(255, Math.max(0, r | 0));
      data[i + 1] = Math.min(255, Math.max(0, g | 0));
      data[i + 2] = Math.min(255, Math.max(0, b | 0));
      data[i + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

// ---------- Cloud texture ----------
// White FBM, alpha-modulated. Sparse enough that oceans peek through.
export function createCloudTexture(W = 512, H = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(W, H);
  const data = img.data;

  for (let py = 0; py < H; py++) {
    const v = py / H;
    const lat = (0.5 - v) * Math.PI;
    for (let px = 0; px < W; px++) {
      const lng = (px / W - 0.5) * Math.PI * 2;
      const cl = Math.cos(lat);
      const x = Math.cos(lng) * cl, y = Math.sin(lat), z = Math.sin(lng) * cl;
      const clouds = fbm3(x * 3.0 + 50, y * 3.0, z * 3.0, 5);
      // Cloud bands cluster near the equator and storm tracks; sparser
      // at the poles.
      const band = 1 - Math.abs(lat) * 0.8;
      let a = Math.max(0, (clouds + 0.05) * 1.6) * band;
      a = Math.min(1, a);
      a = a * a; // sharpen the wisps

      const i = (py * W + px) * 4;
      data[i] = 255;
      data[i + 1] = 255;
      data[i + 2] = 255;
      data[i + 3] = (a * 255) | 0;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

// ---------- Night-lights (city lights) texture ----------
// Bright dots on land only. Real city lights aren't random — they cluster
// around habitable zones (mid-latitudes, coastal plains). We approximate
// that by sampling the same elevation field as the surface map: land cells
// near temperate latitudes get a higher "settlement" probability, polar /
// desert / pure ocean get fewer. Output is greyscale (white = light) so
// the shader can multiply it with a warm tint.
export function createNightLightsTexture(W = 1024, H = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(W, H);
  const data = img.data;

  function landMass(lng, lat) {
    const cl = Math.cos(lat);
    const x = Math.cos(lng) * cl;
    const y = Math.sin(lat);
    const z = Math.sin(lng) * cl;
    const continents = fbm3(x * 1.5, y * 1.5, z * 1.5, 5);
    const detail = fbm3(x * 5.5 + 11, y * 5.5, z * 5.5, 3);
    const elev = continents * 0.8 + detail * 0.2;
    const landBias = 0.08 - Math.abs(lat) * 0.04;
    return elev - landBias; // > 0 = land
  }

  // Coarse "civilization density" — big blobs where humans cluster.
  // Low frequency, mostly positive on land, sparse over deep ocean.
  function density(lng, lat) {
    const cl = Math.cos(lat);
    const x = Math.cos(lng) * cl, y = Math.sin(lat), z = Math.sin(lng) * cl;
    return fbm3(x * 2.2 + 71, y * 2.2, z * 2.2, 4);
  }

  for (let py = 0; py < H; py++) {
    const v = py / H;
    const lat = (0.5 - v) * Math.PI;
    const absLat = Math.abs(lat);
    for (let px = 0; px < W; px++) {
      const lng = (px / W - 0.5) * Math.PI * 2;
      const land = landMass(lng, lat);
      const dens = density(lng, lat) * 0.5 + 0.5; // [0,1]

      // Lights only on land, biased to habitable latitudes (10°–60°).
      // Polar caps and deep equator rainforests still get some lights
      // but at reduced intensity — matches reality roughly.
      const latSuitability = Math.max(0, 1 - Math.max(0, absLat - 0.95) * 2);
      const landMask = Math.max(0, Math.min(1, land * 8));
      const baseLight = Math.pow(dens, 2.5) * latSuitability * landMask;

      // High-frequency noise sprinkles individual cities. Where the
      // noise spike is high, multiply by an extra factor — gives
      // scattered bright dots inside an otherwise dimmer region.
      const cl = Math.cos(lat);
      const x = Math.cos(lng) * cl, y = Math.sin(lat), z = Math.sin(lng) * cl;
      const city = Math.pow(Math.max(0, fbm3(x * 25, y * 25, z * 25, 3)), 4);
      const light = Math.min(1, baseLight + city * 0.6 * baseLight);

      const v8 = Math.min(255, Math.floor(light * 255));
      const i = (py * W + px) * 4;
      data[i] = v8;
      data[i + 1] = v8;
      data[i + 2] = v8;
      data[i + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.LinearSRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

// ---------- Specular (ocean) map ----------
// White over ocean, near-black over land. The shader uses this to add
// a sun glint highlight only on water — land is matte. Slight noise so
// the boundary isn't razor-sharp.
export function createSpecularTexture(W = 1024, H = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(W, H);
  const data = img.data;

  for (let py = 0; py < H; py++) {
    const lat = (0.5 - py / H) * Math.PI;
    for (let px = 0; px < W; px++) {
      const lng = (px / W - 0.5) * Math.PI * 2;
      const cl = Math.cos(lat);
      const x = Math.cos(lng) * cl, y = Math.sin(lat), z = Math.sin(lng) * cl;
      const continents = fbm3(x * 1.5, y * 1.5, z * 1.5, 5);
      const detail = fbm3(x * 5.5 + 11, y * 5.5, z * 5.5, 3);
      const elev = continents * 0.8 + detail * 0.2;
      const landBias = 0.08 - Math.abs(lat) * 0.04;
      // Sea-ice regions get a mid-gray (low-glint) so the poles don't
      // glint brightly under the sun.
      const ice = Math.abs(lat) > 1.35;
      let s;
      if (ice) {
        s = 0.25;
      } else if (elev < landBias) {
        s = 1.0;
      } else {
        s = 0.0;
      }
      const i = (py * W + px) * 4;
      const v = (s * 255) | 0;
      data[i] = v; data[i + 1] = v; data[i + 2] = v; data[i + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.LinearSRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}
// Reuses the project-wide snoise / fbm via small inline copies; the
// shader budget for a 1024×512 sphere is small enough that we can
// re-import from Interstellar/shared/shaders.js if we want to dedupe
// later. Keeping a self-contained module avoids touching other code
// paths that depend on the existing import shape.

const EARTH_VS = /* glsl */ `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

// Day/night + warm terminator + atmospheric rim. The fragment builds
// the lit color from the surface map, multiplies by a smoothstep of
// dot(N, sunDir), and adds (a) a Gaussian warm tint centered on the
// terminator and (b) a Fresnel blue glow at the day-side limb.
const EARTH_FS = /* glsl */ `
  uniform sampler2D uMap;        // daytime surface (continents + oceans)
  uniform sampler2D uNightMap;   // city lights, greyscale
  uniform sampler2D uSpecMap;    // 1 over ocean, 0 over land
  uniform vec3 uSunDir;
  uniform vec3 uAtmoColor;
  uniform vec3 uNightColor;
  uniform float uTime;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdL = dot(N, uSunDir);

    vec3 surface  = texture2D(uMap, vUv).rgb;
    float cityLit = texture2D(uNightMap, vUv).r;
    float ocean   = texture2D(uSpecMap, vUv).r;

    // Smooth terminator. The wide band (-0.20..0.25) lets the night
    // side linger so city lights read clearly along the rim.
    float day = smoothstep(-0.20, 0.25, NdL);

    // Warm twilight band — gaussian centered on NdL=0, so the rim of
    // the planet glows orange at the day/night boundary.
    float terminator = exp(-pow(NdL * 5.5, 2.0));
    vec3 twilight = vec3(1.0, 0.55, 0.28) * terminator * 0.55 * step(-0.25, NdL);

    // Atmospheric rim — only on the day side, strongest at the limb.
    float fresnel = 1.0 - max(dot(N, V), 0.0);
    float dayRim = smoothstep(-0.05, 0.55, NdL);
    vec3 atmoRim = uAtmoColor * pow(fresnel, 2.8) * dayRim * 0.75;

    // Ocean specular glint — a narrow highlight where the sun reflects
    // off water. Phong-ish: tight power on the half-vector. Only kicks
    // in on the day side, scaled by the ocean mask.
    vec3 H = normalize(uSunDir + V);
    float spec = pow(max(dot(N, H), 0.0), 64.0);
    vec3 oceanGlint = vec3(1.0, 0.95, 0.78) * spec * ocean * dayRim * 1.6;

    // Night side. Dim base + city lights scaled by the night factor so
    // cities glow more strongly where it's darkest, then soften as the
    // sun rises (you don't see streetlights at noon).
    float nightFactor = 1.0 - day;
    vec3 cityGlow = vec3(1.0, 0.78, 0.42) * cityLit * pow(nightFactor, 1.4) * 2.2;
    vec3 night = uNightColor * 0.45 + surface * 0.03 + cityGlow;

    vec3 lit = surface * day + twilight + atmoRim + oceanGlint;
    vec3 color = mix(night, lit, day);

    gl_FragColor = vec4(color, 1.0);
  }
`;

// Cloud pass: same lighting model but multiplies the white cloud
// texture alpha by the day factor. The sphere is slightly larger than
// Earth so it reads as a layer above the surface.
const CLOUD_FS = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uSunDir;
  uniform float uTime;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  void main() {
    vec4 cloud = texture2D(uMap, vUv);
    if (cloud.a < 0.02) discard;
    vec3 N = normalize(vWorldNormal);
    float NdL = dot(N, uSunDir);
    float day = smoothstep(-0.10, 0.30, NdL);
    // Clouds catch more warm light at the terminator.
    float warm = exp(-pow(NdL * 5.0, 2.0)) * 0.5;
    vec3 tint = mix(vec3(0.7, 0.65, 0.85), vec3(1.0, 0.95, 0.85), day) + vec3(1.0, 0.55, 0.3) * warm;
    gl_FragColor = vec4(tint, cloud.a * (0.4 + day * 0.6));
  }
`;

// Atmosphere shell — back-side rendering on a slightly oversized
// sphere. Fresnel-based blue glow concentrated on the day-side limb,
// fading to nothing on the night side. This is what gives Earth its
// iconic thin-blue-ring appearance.
const ATMO_VS = /* glsl */ `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  void main() {
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;
const ATMO_FS = /* glsl */ `
  uniform vec3 uSunDir;
  uniform vec3 uAtmoColor;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    // Inverted normal because we're rendering BackSide — the visible
    // rim faces away from the camera, so flip N for the Fresnel.
    float fresnel = pow(1.0 - abs(dot(N, V)), 3.5);
    float dayRim = smoothstep(-0.05, 0.55, dot(N, uSunDir));
    gl_FragColor = vec4(uAtmoColor * fresnel * dayRim * 1.2, fresnel * dayRim * 0.95);
  }
`;

// ---------- Public factory ----------
// Returns the four meshes plus shared uniforms / helpers. Caller adds
// them to its scene; render loop rotates the cloud sphere and updates
// `setSunDir` each frame as Earth orbits.
//
// Sun sits at the scene origin — the heliocentric frame: Earth-Moon-
// Queqiao all live in a sub-group that orbits around it. SUN_DIR is
// kept as the *initial* direction from Earth toward the sun (a unit
// vector pointing from a representative Earth position back to the
// origin), used as a sane default before the first per-frame update.
export const SUN_DISTANCE = 4;
export const SUN_DIR = new THREE.Vector3(-1, 0, 0).normalize();

export function createEarth(scene, opts = {}) {
  const EARTH_R = opts.earthRadius ?? 0.5;
  const atmoColor = new THREE.Color(0x4a8eff);

  const surfaceTex = createEarthSurfaceTexture(1024, 512);
  const cloudTex = createCloudTexture(512, 256);
  const nightTex = createNightLightsTexture(1024, 512);
  const specTex = createSpecularTexture(1024, 512);

  // Earth surface.
  const earthMat = new THREE.ShaderMaterial({
    vertexShader: EARTH_VS,
    fragmentShader: EARTH_FS,
    uniforms: {
      uMap:        { value: surfaceTex },
      uNightMap:   { value: nightTex },
      uSpecMap:    { value: specTex },
      uSunDir:     { value: SUN_DIR.clone() },
      uAtmoColor:  { value: atmoColor.clone() },
      uNightColor: { value: new THREE.Color(0x0a1424) },
      uTime:       { value: 0 },
    },
  });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(EARTH_R, 96, 64), earthMat);

  // Cloud layer — slightly larger sphere, slightly different rotation
  // axis so the surface and clouds don't appear locked together.
  const cloudMat = new THREE.ShaderMaterial({
    vertexShader: EARTH_VS,
    fragmentShader: CLOUD_FS,
    uniforms: {
      uMap:    { value: cloudTex },
      uSunDir: { value: SUN_DIR.clone() },
      uTime:   { value: 0 },
    },
    transparent: true,
    depthWrite: false,
  });
  const clouds = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_R * 1.018, 64, 48),
    cloudMat,
  );

  // Atmosphere shell — back-side, transparent, no depth write so it
  // composites over the Earth surface without z-fighting.
  const atmoMat = new THREE.ShaderMaterial({
    vertexShader: ATMO_VS,
    fragmentShader: ATMO_FS,
    uniforms: {
      uSunDir:    { value: SUN_DIR.clone() },
      uAtmoColor: { value: atmoColor.clone() },
    },
    transparent: true,
    side: THREE.BackSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_R * 1.07, 64, 48),
    atmoMat,
  );

  // Distant sun — procedural plasma disc + multi-layer corona + lens
  // flare. Sits at the scene origin so the heliocentric frame works:
  // Earth orbits around (0,0,0), and the per-frame setSunDir() call
  // re-points the day/night uniforms at this fixed position. All handled
  // in ./sun.js so the sun rendering can evolve without touching this file.
  //
  // Pass `skipSun: true` if the caller wants to manage the sun mesh
  // itself (e.g. to place it at a visible distance behind Earth, as
  // RocketLaunch does). The Earth/cloud/atmosphere meshes still get
  // the day/night shader treatment — they're pointed at whatever sun
  // direction setSunDir() receives, regardless of whether the bundled
  // sun mesh is present.
  const sun = opts.skipSun ? null : createSunMesh({
    position: new THREE.Vector3(0, 0, 0),
    radius: 0.6,
    flareScale: 5.5,
  });
  const added = [earth, clouds, atmosphere];
  if (sun) added.push(sun.group);
  scene.add(...added);

  return {
    earth,
    clouds,
    atmosphere,
    sun: sun ? sun.group : null,
    sunController: sun,
    sunDir: SUN_DIR,
    sunDistance: SUN_DISTANCE,
    surfaceTex,
    cloudTex,
    // Earth's position changes each frame as it orbits the sun; the
    // day/night shader needs the unit vector pointing FROM Earth TOWARD
    // the sun to know which hemisphere is lit. Call once per frame from
    // the render loop.
    setSunDir(dir) {
      earthMat.uniforms.uSunDir.value.copy(dir);
      cloudMat.uniforms.uSunDir.value.copy(dir);
      atmoMat.uniforms.uSunDir.value.copy(dir);
    },
    update(dt, aspect = 1) {
      earthMat.uniforms.uTime.value += dt;
      cloudMat.uniforms.uTime.value += dt;
      // Cloud sphere rotates around its tilted axis slightly faster than
      // Earth's spin so the cloud field visibly drifts.
      clouds.rotation.y += dt * 0.015;
      if (sun) sun.update(dt, aspect);
    },
    dispose() {
      const removed = [earth, clouds, atmosphere];
      if (sun) removed.push(sun.group);
      scene.remove(...removed);
      earth.geometry.dispose();   earthMat.dispose();
      clouds.geometry.dispose();  cloudMat.dispose();
      atmosphere.geometry.dispose(); atmoMat.dispose();
      if (sun) sun.dispose();
      surfaceTex.dispose();
      cloudTex.dispose();
      nightTex.dispose();
      specTex.dispose();
    },
  };
}
