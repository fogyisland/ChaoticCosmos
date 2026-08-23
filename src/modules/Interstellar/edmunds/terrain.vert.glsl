#include <common>
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
varying float vMacro;     // 大尺度噪声,用于地形分区
varying float vMoisture;  // 湿度噪声,用于"绿洲 vs 沙漠"
uniform float uHeight;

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
  // 大尺度分区:用低频噪声决定"哪里是平原 / 山地"
  float macro = fbm(uv * 1.5);
  // 中频叠加 macro → 山脊与平原的边界不那么规则
  float h = fbm(uv * 2.5 + macro) * uHeight;
  p += normal * h;
  vElevation = h;
  vMacro = macro;
  // 独立湿度通道(种子偏移避免与地形相关),用于"少数绿洲"
  vMoisture = fbm(uv * 1.2 + vec2(7.3, 11.8));

  float eps = 0.05;
  vec3 px = position + vec3(eps, 0, 0);
  vec3 pz = position + vec3(0, 0, eps);
  px += normal * fbm(px.xz * 1.2 + px.y * 1.0) * uHeight;
  pz += normal * fbm(pz.xz * 1.2 + pz.y * 1.0) * uHeight;
  vec3 n = normalize(cross(px - p, pz - p));
  vNormal = normalize(normalMatrix * n);

  vec4 worldPos = modelMatrix * vec4(p, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
