#include <common>
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
varying float vNoise;
varying vec2 vUv;
uniform float uHeight;
uniform float uTime;

// 内联 fBM(snoise + 多倍频)避免引用 common.glsl 外的 snoise 函数
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), u = fract(p);
  vec2 a = vec2(hash(i), hash(i + vec2(1, 0)));
  vec2 b = vec2(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)));
  vec2 c = mix(a, b, u.x);
  return mix(c.x, c.y, u.y) * 2.0 - 1.0;
}
// fbm01:把 -1..1 的 vnoise 累加成 0..1 范围,且 * 2 增益让极值更突出
// (普通 fbm 累加值集中在 0.5 附近,这里给一个 * 1.8 增益扩展到 0..1 全程)
float fbm01(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * (vnoise(p) * 0.5 + 0.5);
    p *= 2.0; a *= 0.5;
  }
  // 增益+钳制:让值的范围真正用满 0..1,而非挤在 0.5 附近
  return clamp(v * 1.4, 0.0, 1.0);
}
// 原始 -1..1 范围(给顶点位移)
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p *= 2.0; a *= 0.5;
  }
  return v;
}

void main() {
  vec3 p = position;
  vUv = uv;
  // 时间位移让冰云纹路缓慢"升华流动"
  vec2 drift = vec2(uTime * 0.005, uTime * 0.003);
  // 频率 3.0:大块连续冰面,看不到 polygon 边缘;8 个 octave 让大块边缘有微细节
  vec2 nUV = uv * 3.0 + drift;
  float h = fbm(uv * 3.0 + drift) * uHeight;
  p += normal * h;
  vElevation = h;
  vNoise = fbm01(nUV);

  // 数值法线(用同一个 drift)
  float eps = 0.05;
  vec3 px = position + vec3(eps, 0, 0);
  vec3 pz = position + vec3(0, 0, eps);
  px += normal * fbm(px.xz * 0.5 + px.y * 0.7 + drift) * uHeight;
  pz += normal * fbm(pz.xz * 0.5 + pz.y * 0.7 + drift) * uHeight;
  vec3 n = normalize(cross(px - p, pz - p));
  vNormal = normalize(normalMatrix * n);

  vec4 worldPos = modelMatrix * vec4(p, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
