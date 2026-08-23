// vibecomos/src/modules/Interstellar/miller/ocean.frag.glsl
// Fragment shader for Miller's planet. Composes:
//
//   1. Surface detail via 3D FBM — fine wave texture modulated by tidal
//      alignment (tidal side has more variation), driving bump-mapped
//      normal + water/depth/foam colour ramps.
//   2. Water body colour — three-segment mix by FBM height (deep navy
//      → mid water → foam white) merged with vWaveHeight bands so the
//      vertex-displaced tidal wall still reads as a giant crest.
//   3. Starfield/accretion-disk reflection via the uBackground cubemap
//      mixed in by Fresnel — the dominant visual on glancing angles.
//   4. Atmospheric rim (Rayleigh) — blue halo around the silhouette.
//   5. BH backlight — warm accretion tint on the hemisphere facing
//      Gargantua, cool ambient on the back.
precision highp float;

uniform vec3 uWaterColor;
uniform vec3 uDeepColor;
uniform vec3 uFoamColor;
uniform vec3 uAccretionGlow;
uniform samplerCube uBackground;
uniform float uTime;
uniform vec3 uTidalDir;

varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vWaveHeight;
varying float vDepthFactor;

// === 3D value noise + FBM ===
// 给海水表面增加高低频细节:低频做大尺度起伏、高频做细密浪花。
// 5 个 octave,每层 2x 频率 + 域偏移避免周期感。
float hash3(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float noise3D(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
        mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
        mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y),
    f.z);
}

float waveFBM(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise3D(p);
    p = p * 2.02 + vec3(100.0);
    a *= 0.5;
  }
  return v;
}

// Tone mapping is handled by the post-FX OutputPass (see
// Interstellar/shared/postFX.js). Writing gl_FragColor in linear space
// here and letting OutputPass apply ACES keeps the planet consistent
// with the rest of the scene — applying ACES here would double-tonemap
// after OutputPass runs.

void main() {
  // 海水表面细节 —— 3D FBM 在世界空间位置采样,沿时间流动,
  // 受潮汐方向加权(潮汐面噪声幅度更大)。
  // 球面采样空间内,放大 4x 让细节可见。
  vec3 tidalDir = normalize(uTidalDir);
  float tidalWeight = 0.45 + 0.55 * max(dot(vWorldNormal, tidalDir), 0.0);
  vec3 wavePos = vWorldPos * 4.0 + vec3(0.0, uTime * 0.3, uTime * 0.1);
  float h = waveFBM(wavePos) * tidalWeight;

  // Bump mapping —— 用 FBM 在三个轴的有限差分构造扰动法线,
  // 给海面增加高频反光/暗影细节,而不改变几何形状。
  float eps = 0.02;
  float hX = (waveFBM(wavePos + vec3(eps, 0.0, 0.0)) - h) * tidalWeight;
  float hY = (waveFBM(wavePos + vec3(0.0, eps, 0.0)) - h) * tidalWeight;
  float hZ = (waveFBM(wavePos + vec3(0.0, 0.0, eps)) - h) * tidalWeight;
  vec3 bumpN = normalize(vNormal - vec3(hX, hY, hZ) * 2.5);

  // 三段水色 —— FBM 高度驱动色阶(深海→浅水→浪花白),
  // 与顶点位移量(vWaveHeight)合并:潮汐浪墙顶端仍按位移染色为 foam,
  // 普通海面按 FBM 起伏染色。
  vec3 deepOcean = vec3(0.01, 0.08, 0.20);
  vec3 shallowWater = vec3(0.05, 0.35, 0.55);
  vec3 foamColor = vec3(0.92, 0.96, 1.00);
  vec3 fbmColor = mix(deepOcean, shallowWater, h);
  fbmColor = mix(fbmColor, foamColor, smoothstep(0.65, 0.8, h));

  vec3 deepMix = mix(uDeepColor, uWaterColor, smoothstep(-0.2, -0.05, vWaveHeight));
  vec3 vertexColor = mix(deepMix, uFoamColor, smoothstep(0.55, 0.8, vWaveHeight));
  // FBM 表面色与顶点位移色各占一半:浪墙颜色仍由顶点位移主导(保持戏剧性),
  // 普通海面颜色由 FBM 主导(增加细节)。
  vec3 body = mix(vertexColor, fbmColor, 0.55);

  // Fresnel: stronger reflection at glancing angles (where the surface
  // normal is perpendicular to the view direction). The cubemap is the
  // starfield + accretion disk created in shared/starfield.js, so the
  // reflected sky carries the Gargantua glow onto the planet surface.
  // Mix at 0.18 — at higher values the bright cubemap washes the
  // water/deep ramp into a uniform icy tone.
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(1.0 - max(dot(bumpN, viewDir), 0.0), 3.0);
  vec3 skyTint = texture(uBackground, reflect(-viewDir, bumpN)).rgb;

  // Disk glow tinted onto the side of the planet facing Gargantua. Low
  // values so it doesn't blow out — accretion glow is multiplicative,
  // not additive, so deep water stays deep.
  vec3 diskTint = uAccretionGlow * vDepthFactor * fresnel * 0.06;

  // 镜面高光 —— bump 法线 + Blinn-Phong,模拟海面强烈反光
  // (海面散射 BH 金光的视觉锚点)
  vec3 L = normalize(tidalDir);
  vec3 H = normalize(L + viewDir);
  float NdotH = max(dot(bumpN, H), 0.0);
  float spec = pow(NdotH, 64.0) * 1.2;
  vec3 specColor = vec3(1.0, 0.85, 0.6) * spec;

  vec3 color = mix(body, skyTint, fresnel * 0.18) + diskTint + specColor;

  // 大气瑞利散射边缘光晕 —— 行星轮廓外缘的淡蓝色光晕,
  // Fresnel 项保证只在掠射角(轮廓边缘)出现,正面看几乎不可见,
  // 让行星"有大气"而不是"裸水滴"。Rayleigh 近似:边缘越斜,大气越厚。
  float rim = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.5);
  vec3 atmosphereColor = vec3(0.28, 0.58, 0.95);
  color += atmosphereColor * rim * 0.85;

  // 黑洞侧半球受光 —— Gargantua 位于 tidalDir 方向,
  // 朝它的半球整体加一层吸积盘暖色调,
  // 背向侧只保留冷色环境光。NdotL 用世界空间法线算。
  float worldNdotL = max(dot(vWorldNormal, normalize(uTidalDir)), 0.0);
  vec3 bhLit = uAccretionGlow * worldNdotL * 0.35;
  color += bhLit;

  gl_FragColor = vec4(color, 1.0);
}