precision highp float;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
varying float vMacro;
varying float vMoisture;
uniform vec3 uSandColor;
uniform vec3 uDarkColor;
uniform vec3 uRockColor;       // 裸露岩层(山地)
uniform vec3 uOasisColor;      // 绿洲(湿度高 + 海拔低 = 有水/植被)
uniform vec3 uHazeColor;       // 大气霾(沙尘 + 远处朦胧)
uniform vec3 uLightDir;

void main() {
  vec3 N = normalize(vNormal);
  float ndl = max(0.0, dot(N, normalize(uLightDir)));

  // === 三段地形 ===
  // 低海拔(谷地):暗岩或绿洲(看湿度)
  // 中海拔:黄沙
  // 高海拔:亮岩(山顶)
  vec3 valley = mix(uDarkColor, uOasisColor, smoothstep(0.25, 0.55, vMoisture));
  vec3 base = mix(valley, uSandColor, smoothstep(-0.15, 0.05, vElevation));
  base = mix(base, uRockColor, smoothstep(0.10, 0.20, vElevation));

  // === 漫反射 + 环境光 ===
  vec3 ambient = base * 0.4;
  vec3 diffuse = base * ndl * 0.7;

  // === 黄沙微弱镜面(模拟石英颗粒反光) ===
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 H = normalize(V + normalize(uLightDir));
  float spec = pow(max(0.0, dot(N, H)), 32.0) * 0.1;

  vec3 col = ambient + diffuse + vec3(1.0, 0.9, 0.6) * spec;

  // === 大气霾层:边缘 fresnel 沙尘蒙版 ===
  // pow 高 + 强度低 → 只在 silhouette 一圈淡橙红光晕
  float fresnel = pow(1.0 - max(0.0, dot(V, N)), 4.0);
  col = mix(col, uHazeColor, fresnel * 0.45);

  gl_FragColor = vec4(col, 1.0);
}
