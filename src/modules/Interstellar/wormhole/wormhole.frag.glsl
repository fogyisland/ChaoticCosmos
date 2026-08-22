precision highp float;
varying vec3 vWorldPos;
varying vec3 vNormal;
uniform samplerCube uBackgroundCube;
uniform float uDistortion;
uniform float uTime;

void main() {
  vec3 viewDir = normalize(vWorldPos - cameraPosition);
  vec3 normal = normalize(vNormal);
  // Fresnel:视线越斜(接近球面切线),反射越强
  float fresnel = pow(1.0 - max(0.0, dot(-viewDir, normal)), 3.0);
  // 折射:从球内看外部 cubeMap 的扭曲
  vec3 refracted = refract(viewDir, normal, 1.0 / 1.5);
  // Fresnel 强时混合 viewDir 自身(让边缘更扭曲)
  refracted = mix(refracted, viewDir, fresnel * uDistortion);
  // 时间扰动让背景轻微"呼吸"
  refracted += 0.04 * sin(uTime * 0.4) * vec3(0.0, 1.0, 0.0);
  vec3 col = textureCube(uBackgroundCube, refracted).rgb;
  // 边缘加紫蓝光晕(Fresnel 调制)
  col += vec3(0.6, 0.4, 0.9) * fresnel * 0.5;
  gl_FragColor = vec4(col, 1.0);
}