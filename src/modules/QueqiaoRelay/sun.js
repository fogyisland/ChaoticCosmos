// vibecomos/src/modules/QueqiaoRelay/sun.js
// Procedural sun: a sphere with a custom shader that animates plasma
// surface convection (FBM-driven), wrapped by a multi-layer corona
// (back-side fresnel glow) and an additive lens-flare streak system.
//
// The sun is the brightest element in the scene — bloom can't be
// enabled here without affecting the rest of the Queqiao view, so
// the layered additive meshes do the same job optically: the disc
// reads as a hot, glowing object with falloff into space.

import * as THREE from 'three';

// GLSL noise — pulled in as a copy so this module is self-contained.
// Matches the GLSL_HASH/GLSL_SNOISE/GLSL_FBM trio in
// Interstellar/shared/shaders.js but kept inline to avoid an import
// hop into another module's exports.
const NOISE_GLSL = /* glsl */ `
  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }
  vec3 hash33(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.x + p.y) * p.z * vec3(1.0, 2.0, 3.0));
  }
  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + 2.0 * C.xxx;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = mod(((i.z + vec4(0.0, i1.z, i2.z, 1.0)) * 34.0 + 1.0)
                * (i.z + vec4(0.0, i1.z, i2.z, 1.0)), 289.0);
    p = mod(((p + i.y + vec4(0.0, i1.y, i2.y, 1.0)) * 34.0 + 1.0)
           * (p + i.y + vec4(0.0, i1.y, i2.y, 1.0)), 289.0);
    p = mod(((p + i.x + vec4(0.0, i1.x, i2.x, 1.0)) * 34.0 + 1.0)
           * (p + i.x + vec4(0.0, i1.x, i2.x, 1.0)), 289.0);
    vec4 j = p - 49.0 * floor(p * (1.0/7.0) * (1.0/7.0));
    vec4 x_ = floor(j * (1.0/7.0));
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * (1.0/7.0) + 0.5/7.0 - 1.0;
    vec4 y = y_ * (1.0/7.0) + 0.5/7.0 - 1.0;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = inversesqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }
  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * snoise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }
`;

// ---------- Sun disc ----------
// Animated plasma: two FBM octaves at different time speeds give the
// "boiling" surface look. Color ramps from deep red through orange to
// near-white at the hottest spots. Limb darkening via dot(N, V) keeps
// the disc reading as a sphere rather than a flat disc.
const SUN_VS = /* glsl */ `
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;
const SUN_FS = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  ${NOISE_GLSL}
  void main() {
    // Sample noise on the sphere surface using the world normal — gives
    // a continuous field without UV seams (sphere equirectangular UV
    // has bad distortion at the poles).
    vec3 N = normalize(vWorldNormal);
    // Two FBM layers at different scales & speeds so the surface
    // looks like it's roiling instead of scrolling.
    float t = uTime * 0.06;
    float n1 = fbm(N * 4.5 + vec3(t, t * 0.7, -t * 0.4));
    float n2 = fbm(N * 9.0 + vec3(-t * 0.5, t, t * 0.3));
    float plasma = n1 * 0.65 + n2 * 0.35;
    float hot = clamp(plasma * 0.5 + 0.5, 0.0, 1.0);

    // Color ramp: cool deep-orange → mid orange → bright yellow-white.
    vec3 cool = vec3(1.00, 0.32, 0.05);
    vec3 mid  = vec3(1.00, 0.65, 0.18);
    vec3 hot_ = vec3(1.00, 0.96, 0.78);
    vec3 surface = mix(cool, mid, smoothstep(0.30, 0.65, hot));
    surface = mix(surface, hot_, smoothstep(0.70, 0.95, hot));

    // Sunspots: a separate noise field at moderate frequency creates
    // dark patches where magnetic activity suppresses convection. We
    // bias the threshold so spots cover ~5% of the disc, and tint them
    // a deep red rather than pure black (real sunspots are dark but
    // still luminous — ~4000 K vs ~5800 K photosphere).
    float spotN = fbm(N * 2.6 + vec3(t * 0.5, 0.0, -t * 0.3));
    float spot  = smoothstep(0.18, 0.10, spotN);
    vec3 spotColor = vec3(0.42, 0.10, 0.04);
    surface = mix(surface, spotColor, spot * 0.75);

    // Limb darkening — slightly dimmer at the silhouette so the disc
    // reads as a sphere. Multiplicative so the center stays brightest.
    float limb = clamp(dot(N, vViewDir), 0.0, 1.0);
    float darken = mix(0.78, 1.0, pow(limb, 0.45));

    gl_FragColor = vec4(surface * darken, 1.0);
  }
`;

// ---------- Corona shell ----------
// Back-side sphere slightly larger than the disc. Fresnel + animated
// radial noise produces a soft flickering halo. Additive blending so
// it composites over the starfield without darkening it.
const CORONA_VS = /* glsl */ `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  void main() {
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;
const CORONA_FS = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  ${NOISE_GLSL}
  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    // Back-side rendering: invert N for fresnel so the rim faces the camera.
    float fres = pow(1.0 - abs(dot(N, V)), 2.6);

    // Animated radial wisps. The radial direction uses the world
    // position so the noise field rotates with the sun.
    vec3 dir = normalize(vWorldPos);
    float wisp = fbm(dir * 3.0 + vec3(uTime * 0.10, 0.0, uTime * 0.06));
    wisp = wisp * 0.5 + 0.5;
    wisp = pow(wisp, 1.5);

    // Solar prominences: a higher-frequency noise field gated to
    // bright values creates occasional spike-like eruptions at the
    // limb. Time-evolves faster than the wisps so the prominences
    // visibly flicker.
    float promN = fbm(dir * 7.0 + vec3(uTime * 0.25, uTime * 0.4, 0.0));
    promN = smoothstep(0.55, 0.85, promN);
    vec3 promColor = vec3(1.0, 0.45, 0.18);

    float intensity = fres * (0.7 + wisp * 0.6) + promN * fres * 1.2;
    vec3 col = uColor + promColor * promN * fres;
    gl_FragColor = vec4(col * intensity, fres * 0.85);
  }
`;

// ---------- Lens flare ----------
// Cross-shaped streaks plus a small halo sprite, drawn additively in
// the sun's local space. Always face the camera (sprite). Streaks
// give the iconic "lens sun" look in CGI; the halo is a soft bloom
// stand-in since we don't run a post-process here.
const FLARE_VS = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const FLARE_FS = /* glsl */ `
  uniform vec3 uColor;
  uniform float uAspect;     // width / height — so streaks don't squash
  uniform float uStreakPow;  // higher = thinner streaks
  varying vec2 vUv;
  void main() {
    // Center distance, with aspect-corrected X so a horizontal streak
    // and a vertical streak come out the same length regardless of
    // viewport shape.
    vec2 p = vUv - 0.5;
    p.x *= uAspect;
    float r = length(p);
    // Two orthogonal streaks via abs() of the two axes.
    float hStreak = pow(1.0 - smoothstep(0.0, 0.45, abs(p.y)), uStreakPow);
    float vStreak = pow(1.0 - smoothstep(0.0, 0.45, abs(p.x * 1.0)), uStreakPow);
    float streak = max(hStreak, vStreak);
    // Soft round halo at the very center.
    float halo = pow(1.0 - smoothstep(0.0, 0.5, r), 2.5);
    float a = clamp(streak * 0.55 + halo * 0.6, 0.0, 1.0);
    // Fade alpha toward the outer edge so the sprite doesn't have a
    // visible rectangular boundary.
    float edge = 1.0 - smoothstep(0.42, 0.5, r);
    gl_FragColor = vec4(uColor, a * edge);
  }
`;

// ---------- Chromosphere ----------
// Thin pinkish-red shell just above the photosphere — the layer that
// becomes visible as the iconic red ring during a total solar eclipse.
// We render it FrontSide (we look at it from outside) with strong
// Fresnel so the bright ring sits at the limb and fades quickly inward
// and outward. A noise field breaks the ring into irregular patches.
const CHROMO_VS = /* glsl */ `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  void main() {
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;
const CHROMO_FS = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  ${NOISE_GLSL}
  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    // Strong Fresnel — the chromosphere only really "lights up" at
    // the limb; the disc body hides it. fres power 4 keeps it thin.
    float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);

    // Patchy noise so the ring isn't perfectly smooth — real
    // prominences / spicules vary in brightness around the limb.
    vec3 dir = normalize(vWorldPos);
    float n = fbm(dir * 5.0 + vec3(uTime * 0.2, 0.0, uTime * 0.15));
    n = n * 0.5 + 0.5;
    float bright = fres * (0.55 + n * 0.55);

    gl_FragColor = vec4(uColor * bright, fres * (0.7 + n * 0.4));
  }
`;

// ---------- Public factory ----------
// Builds the sun group (disc + corona layers + lens flare sprite) at
// the supplied world position and returns it. Caller is responsible
// for adding it to the scene and calling `update(dt)` each frame.
export function createSunMesh({ position, radius = 0.55, flareScale = 6 }) {
  const group = new THREE.Group();
  group.name = 'sun';

  // Disc with animated plasma surface.
  const disc = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 48, 32),
    new THREE.ShaderMaterial({
      vertexShader: SUN_VS,
      fragmentShader: SUN_FS,
      uniforms: { uTime: { value: 0 } },
    }),
  );
  group.add(disc);

  // Chromosphere — the red ring you see during a total solar eclipse.
  // Sits just outside the disc, FrontSide (visible from outside), with
  // strong Fresnel so it only brightens at the limb. A bit of noise
  // gives the ring some irregular structure.
  const chromosphere = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.05, 48, 32),
    new THREE.ShaderMaterial({
      vertexShader: CHROMO_VS,
      fragmentShader: CHROMO_FS,
      uniforms: {
        uTime:  { value: 0 },
        uColor: { value: new THREE.Color(0xff4a18) },
      },
      transparent: true,
      side: THREE.FrontSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    }),
  );
  group.add(chromosphere);

  // Inner corona — bright, thin, close to the disc.
  const innerCorona = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.18, 48, 32),
    new THREE.ShaderMaterial({
      vertexShader: CORONA_VS,
      fragmentShader: CORONA_FS,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0xffd07a) },
      },
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    }),
  );
  group.add(innerCorona);

  // Mid corona — softer, larger.
  const midCorona = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.7, 48, 32),
    new THREE.ShaderMaterial({
      vertexShader: CORONA_VS,
      fragmentShader: CORONA_FS,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0xff9a3a) },
      },
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    }),
  );
  group.add(midCorona);

  // Outer corona — very faint, much larger, gives the long falloff.
  // Color shifted from saturated orange to warm cream so the outer
  // halo reads as the real corona (which is whitish in photographs),
  // not just more photosphere.
  const outerCorona = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 2.6, 32, 24),
    new THREE.ShaderMaterial({
      vertexShader: CORONA_VS,
      fragmentShader: CORONA_FS,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0xffe0c0) },
      },
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    }),
  );
  group.add(outerCorona);

  // Lens flare — cross-shaped streaks + center halo. Sprite so it
  // always faces the camera, no matter the camera angle.
  const flareMat = new THREE.ShaderMaterial({
    vertexShader: FLARE_VS,
    fragmentShader: FLARE_FS,
    uniforms: {
      uColor: { value: new THREE.Color(0xffeac4) },
      uAspect: { value: 1 },
      uStreakPow: { value: 2.4 },
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
  });
  const flare = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeFlareTexture(),
    color: 0xffe6b0,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    depthTest: false,
  }));
  flare.scale.set(flareScale * 1.6, flareScale * 1.6, 1);
  group.add(flare);
  // Keep the material reference around so we can update aspect.
  group.userData.flareMat = flareMat;

  group.position.copy(position);

  // Track the animated materials for time updates.
  const animatedMaterials = [
    disc.material,
    chromosphere.material,
    innerCorona.material,
    midCorona.material,
    outerCorona.material,
  ];

  return {
    group,
    disc,
    chromosphere,
    flare,
    update(dt, aspect = 1) {
      for (const m of animatedMaterials) m.uniforms.uTime.value += dt;
      flareMat.uniforms.uAspect.value = aspect;
    },
    dispose() {
      disc.geometry.dispose();
      disc.material.dispose();
      chromosphere.geometry.dispose();
      chromosphere.material.dispose();
      innerCorona.geometry.dispose();
      innerCorona.material.dispose();
      midCorona.geometry.dispose();
      midCorona.material.dispose();
      outerCorona.geometry.dispose();
      outerCorona.material.dispose();
      flareMat.dispose();
      if (flare.material.map) flare.material.map.dispose();
      flare.material.dispose();
    },
  };
}

// One-time texture bake for the lens-flare sprite — a soft radial
// gradient that the sprite's color modulates. Doing this once in JS
// (vs per-frame in the shader) keeps the per-frame work tiny.
function makeFlareTexture(size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const grad = ctx.createRadialGradient(cx, cx, 0, cx, cx, cx);
  grad.addColorStop(0.00, 'rgba(255,255,255,1.0)');
  grad.addColorStop(0.18, 'rgba(255,238,200,0.7)');
  grad.addColorStop(0.45, 'rgba(255,180,80,0.18)');
  grad.addColorStop(1.00, 'rgba(255,120,40,0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
