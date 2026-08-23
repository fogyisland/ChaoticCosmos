precision highp float;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
varying float vNoise;
varying vec2 vUv;
uniform vec3 uIceColor;
uniform vec3 uCrackColor;
uniform vec3 uSnowColor;
uniform vec3 uAmmoniaGlow;
uniform vec3 uLightDir;

void main() {
  vec3 N = normalize(vNormal);
  float ndl = max(0.0, dot(N, normalize(uLightDir)));

  // 主色:低噪声值 → 深缝冰隙,高噪声值 → 冰面
  // 0.30..0.55 的过渡窗口给出明显的"斑块"分布
  float iceMix = smoothstep(0.30, 0.55, vNoise);
  vec3 base = mix(uCrackColor, uIceColor, iceMix);
  // 更高噪声(峰值)处叠加少量积雪
  base = mix(base, uSnowColor, smoothstep(0.65, 0.85, vNoise) * 0.55);

  vec3 ambient = base * 0.25;
  vec3 diffuse = base * ndl * 0.75;

  // 冰面高光
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 H = normalize(V + normalize(uLightDir));
  float spec = pow(max(0.0, dot(N, H)), 64.0) * 0.35;

  // 氨气菲涅尔:视线越斜(球面边缘),氨气云雾越浓 → 青绿色光晕
  // 这是曼恩星"剧毒氨气 + 升华冰云"的视觉签名
  // pow 5.0 + 强度 0.65 → 只在 silhouette 一圈强,中心几乎无影响
  float fresnel = pow(1.0 - max(0.0, dot(V, N)), 5.0);

  vec3 col = ambient + diffuse + vec3(1.0, 0.95, 1.0) * spec;
  col += fresnel * uAmmoniaGlow * 0.65;

  gl_FragColor = vec4(col, 1.0);
}
