precision highp float;
varying vec3 vWorldPos;
varying vec3 vNormal;
uniform samplerCube uBackgroundCube;
uniform float uDistortion;
uniform float uTime;

// 虫洞物理:
//   球面是一块极高折射率的"引力透镜",把另一端星系包裹在球内
//   边缘 (Fresnel) 越斜,折射光路越扭曲,像"看穿时空隧道"
//   加了细微 sin/cos 扰动 → 模拟引力波造成的时空涟漪
void main() {
  vec3 viewDir = normalize(vWorldPos - cameraPosition);
  vec3 normal = normalize(vNormal);

  // Fresnel:视线越斜,反射/扭曲越强
  float fresnel = pow(1.0 - max(0.0, dot(-viewDir, normal)), 2.8);

  // 折射方向:从球内看外部 cubeMap
  vec3 refracted = refract(viewDir, normal, 1.0 / 1.5);

  // 边缘强烈折射扭曲(球面边缘时空弯曲最剧烈)
  refracted = mix(refracted, viewDir, fresnel * uDistortion);

  // === 关键:逐像素引力波扰动 ===
  // 用 refracted 方向自身做相位,确保扰动平滑而非网格状
  // 三个不同频率叠加 → 像真实的时空涟漪,有深有浅
  float t = uTime;
  refracted.x += sin(refracted.y * 8.0 + t * 1.8) * 0.05;
  refracted.y += sin(refracted.z * 6.0 + t * 1.3) * 0.04;
  refracted.z += cos(refracted.x * 9.0 + t * 2.1) * 0.045;

  vec3 col = textureCube(uBackgroundCube, refracted).rgb;

  // === 虫洞紫蓝光晕:边缘发光,中心透明显星系 ===
  // 双层 Fresnel:内层软光晕(广角),外层锐利光晕(仅 silhouette)
  float halo = pow(1.0 - max(0.0, dot(-viewDir, normal)), 1.5);
  col += vec3(0.45, 0.3, 0.95) * halo * 0.35;        // 广角紫蓝光晕
  col += vec3(0.8, 0.6, 1.0) * fresnel * 0.55;      // 锐利边缘高光

  // === "隧道深度"暗示:中心一点微微偏冷/亮,模拟"另一端的光" ===
  float depth = 1.0 - fresnel;
  col += vec3(0.7, 0.85, 1.0) * depth * depth * 0.08;

  gl_FragColor = vec4(col, 1.0);
}