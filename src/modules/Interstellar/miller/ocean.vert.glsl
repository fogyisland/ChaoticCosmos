// vibecomos/src/modules/Interstellar/miller/ocean.vert.glsl
// Miller's planet vertex shader. Replaces the old Gerstner-wave approach
// (uniform spherical ripples) with two effects layered together:
//
//   1. micro waves  — low-amplitude simplex noise, ~0.08 world units.
//                     Adds surface texture everywhere.
//   2. tidal wall    — vertices facing Gargantua (uTidalDir) are pulled
//                     sharply outward. pow(x, 3.0) makes the wall steep
//                     on the front face and flat on the back, which is
//                     what produces the iconic "one giant wave looming
//                     over the planet" silhouette.
//
// Displacement is applied along the sphere normal (radial). vWaveHeight
// (the displacement amount) drives the foam/colour mix in the fragment
// shader. vDepthFactor (1 - alignment with Gargantua) drives the
// accretion-disk glow tint.
uniform float uTime;
uniform float uAmplitude;
uniform vec3 uTidalDir;
uniform float uTidalSteepness;

varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vWaveHeight;
varying float vDepthFactor;

// Stefan Gustavson's simplex noise (snoise). Public-domain reference
// implementation — ~50 lines but cheaper than dragging in a chunk
// library for one module.
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

void main() {
  vec3 pos = position;
  vec3 sphereN = normalize(position);

  // Micro waves via snoise — the IcosahedronGeometry vertex positions
  // (radius-scaled) make the snoise input ~[-9, 9], which snoise handles
  // safely. snoise output is roughly [-1, 1]; we clamp defensively in
  // case the GPU returns Inf/NaN for any input edge case.
  float micro = clamp(
    snoise(pos * 3.0 + vec3(uTime * 0.8)) * 0.08 * uAmplitude,
    -0.5, 0.5
  );

  vec3 tidalDir = normalize(uTidalDir);
  float alignment = dot(sphereN, tidalDir);
  float tidalRaw = pow(max(alignment, 0.0), 3.0);
  float tidal = clamp(tidalRaw * uTidalSteepness, 0.0, 2.0);

  float totalDisp = clamp(micro + tidal, -1.0, 2.0);
  pos += sphereN * totalDisp;

  vWaveHeight = totalDisp;
  vDepthFactor = 1.0 - alignment;
  vNormal = normalize(normalMatrix * normal);
  // 世界空间法线 —— 用于在 fragment 中算"黑洞侧受光"半球光照。
  vec3 worldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  vWorldNormal = worldNormal;
  vec4 worldPos = modelMatrix * vec4(pos, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}