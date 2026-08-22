#include <common>
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
uniform float uTime;
uniform float uAmplitude;

vec3 gerstner(vec3 pos, vec2 dir, float steep, float wavelength, float speed) {
  float k = 6.2831853 / wavelength;
  float c = sqrt(9.8 / k) * speed;
  float f = k * (dot(dir, pos.xz) - c * uTime);
  float a = steep / k * uAmplitude;
  return vec3(
    dir.x * (a * cos(f)),
    a * sin(f),
    dir.y * (a * cos(f))
  );
}

void main() {
  vec3 p = position;
  vec3 displaced = vec3(0);
  displaced += gerstner(p, vec2(1.0, 0.3), 0.4, 8.0, 1.5);
  displaced += gerstner(p, vec2(-0.6, 0.8), 0.25, 4.0, 1.2);
  displaced += gerstner(p, vec2(0.4, -0.9), 0.18, 2.0, 1.8);
  p += displaced;
  vElevation = displaced.y;

  // 简化法线:用 3 个邻近采样数值微分
  float eps = 0.01;
  vec3 px = position + vec3(eps, 0, 0);
  vec3 pz = position + vec3(0, 0, eps);
  px += gerstner(px, vec2(1.0, 0.3), 0.4, 8.0, 1.5);
  px += gerstner(px, vec2(-0.6, 0.8), 0.25, 4.0, 1.2);
  px += gerstner(px, vec2(0.4, -0.9), 0.18, 2.0, 1.8);
  pz += gerstner(pz, vec2(1.0, 0.3), 0.4, 8.0, 1.5);
  pz += gerstner(pz, vec2(-0.6, 0.8), 0.25, 4.0, 1.2);
  pz += gerstner(pz, vec2(0.4, -0.9), 0.18, 2.0, 1.8);
  vec3 n = normalize(cross(px - p, pz - p));
  vNormal = normalize(normalMatrix * n);

  vec4 worldPos = modelMatrix * vec4(p, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}