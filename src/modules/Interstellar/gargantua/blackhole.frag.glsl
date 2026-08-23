precision highp float;
varying vec2 vUv;

uniform vec2 uResolution;
uniform vec3 uCameraPos;
uniform vec3 uCameraTarget;
uniform float uRs;          // 黑洞半径(事件视界)
uniform float uSteps;       // 光线步数
uniform float uStepSize;
uniform float uDiskThick;
uniform float uDiskBright;
uniform float uLensStrength;
uniform float uTime;
uniform samplerCube uStars;

const float PI = 3.14159265359;

// === 2D value-noise (hash → bilinear) — FBM 吸积盘纹理用 ===
float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i + vec2(0,0)), hash21(i + vec2(1,0)), f.x),
    mix(hash21(i + vec2(0,1)), hash21(i + vec2(1,1)), f.x),
    f.y
  );
}
// 4 个 octave 的 FBM —— 每层旋转 0.5 rad 让纹理有"涡流"方向感,
// 比纯缩放更像流动气体(参考 shadertoy 上的黑洞参考实现)
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.0;
    a *= 0.5;
  }
  return v;
}

// Schwarzschild 偏折近似:bend ray toward singularity by 1.5 * Rs / r
vec3 bendByGravity(vec3 rd, vec3 p, float Rs) {
  vec3 toCenter = -p;
  float r = length(toCenter);
  if (r < 0.01) return rd;
  toCenter /= r;
  float bend = uLensStrength * 1.5 * Rs / (r * r);
  return normalize(rd + toCenter * bend);
}

// 吸积盘采样:FBM 涡流噪声 + 涡旋条纹 + 相对论性多普勒聚束 +
//           三段色温 + 多普勒颜色偏移(蓝→红)+ Kepler 差速公转
vec3 sampleAccretionDisk(vec3 p) {
  float r = length(p.xz);
  if (r < uRs * 1.6 || r > uRs * 9.0) return vec3(0);
  float t = atan(p.z, p.x);

  // Kepler 公转:内圈快外圈慢,角速度 ∝ 1/r^1.5
  // 基础系数 5.0 — 让颗粒明显地"流"起来,而不是缓慢漂浮。
  float omega = 5.0 / pow(r / uRs, 1.5);

  // FBM 噪声 — 角度方向随时间"流动",径向放大倍数高(内圈颗粒更细密)
  vec2 noiseUV = vec2(r * 3.0, t * 4.0 - uTime * omega);
  float n_fbm = fbm(noiseUV);

  // 涡旋条纹 — 在公转方向上叠加角度脊线,造出"丝带状"粒子流
  // 相位随半径轻微扭转 → 形成螺旋臂(实际吸积盘的典型特征)
  float streakPhase = t * 8.0 - uTime * omega * 0.6 + sin(r * 1.5) * 1.8;
  float streak = pow(0.5 + 0.5 * sin(streakPhase), 2.0);
  // FBM 与条纹混合,FBM 主导大尺度起伏,条纹主导粒子流动感
  float n = n_fbm * 0.65 + streak * 0.35;

  // 相对论性多普勒聚束 —— 驱动"一边亮一边暗"的物理量。
  // 轨道速度 β ∝ √(Rs/r) —— 内圈高速接近相对论极限(β≈0.79 at ISCO),
  // 但视觉上封顶 0.6 以防亮侧过曝炸出色阶。
  // 亮度公式 D⁴ = (1 - β·cosθ)^-4 —— 接近相机侧最高 ~5× 增益,
  // 远离侧最小 ~0.1×。
  vec3 orbitDir = normalize(vec3(-p.z, 0.0, p.x));
  vec3 viewDir = normalize(uCameraPos - p);
  float velocityDotView = dot(orbitDir, viewDir);
  float beta = clamp(sqrt(uRs / r), 0.0, 0.6);
  float dopplerBright = clamp(
    pow(max(0.1, 1.0 - beta * velocityDotView), -4.0),
    0.08, 5.0
  );

  // 多普勒颜色偏移 —— 接近侧整体偏蓝白,远离侧整体偏红橙。
  // 这是 Interstellar 黑洞最显著的视觉特征之一。
  float colorMix = velocityDotView * 0.5 + 0.5;  // -1..1 → 0..1
  vec3 dopplerTint = mix(
    vec3(1.25, 0.70, 0.40),  // 远离侧 → 红橙
    vec3(0.55, 0.95, 1.35),  // 接近侧 → 蓝白
    colorMix
  );

  // 色温:内圈极热(亮白) → 中圈(橙黄) → 外圈(暗橙红)
  vec3 innerHot = vec3(1.0, 0.96, 0.85);
  vec3 midWarm = vec3(1.0, 0.72, 0.35);
  vec3 outerCool = vec3(0.80, 0.25, 0.08);
  float tempNorm = clamp((r / uRs - 1.6) / 7.4, 0.0, 1.0);
  vec3 col = mix(innerHot, midWarm, smoothstep(0.0, 0.45, tempNorm));
  col = mix(col, outerCool, smoothstep(0.45, 1.0, tempNorm));

  // 噪声调制亮度 + 多普勒聚束亮度 + 多普勒颜色偏移 + 总亮度
  // 加上一个高频脉冲 —— 真实吸积盘有"心跳式"亮度起伏,
  // 这个 ~5 Hz 的正弦让颗粒视觉上明显"在跳",而不是平移。
  float pulse = 1.0 + 0.18 * sin(uTime * 4.5 + t * 3.0 + r * 2.5);
  col *= (0.4 + 0.7 * n) * dopplerBright * dopplerTint * uDiskBright * pulse;

  // 边缘双向衰减:内缘 fade-in、外缘 fade-out
  float edgeIn = smoothstep(uRs * 1.6, uRs * 2.0, r);
  float edgeOut = 1.0 - smoothstep(uRs * 7.0, uRs * 9.0, r);
  col *= edgeIn * edgeOut;

  // 厚度衰减
  float h = abs(p.y);
  return col * smoothstep(uDiskThick, 0.0, h) * 0.6;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  vec3 ro = uCameraPos;
  vec3 fwd = normalize(uCameraTarget - ro);
  vec3 right = normalize(cross(fwd, vec3(0, 1, 0)));
  vec3 up = cross(right, fwd);
  vec3 rd = normalize(uv.x * right + uv.y * up + 1.5 * fwd);

  vec3 color = vec3(0);
  float t = 0.0;
  bool hitDisk = false;
  vec3 hitPos = vec3(0);

  for (int i = 0; i < 160; i++) {
    if (float(i) >= uSteps) break;
    vec3 p = ro + rd * t;
    float r = length(p);
    if (r < uRs) {
      // 落入事件视界 → 黑
      color = vec3(0);
      break;
    }
    // 检查是否穿过吸积盘平面(y ≈ 0)
    // 用 max() 而不是 =,这样引力透镜把光线折到黑洞背面再绕回来
    // 第二次穿过盘面时,后一次采样的更亮就会覆盖前一次。
    // Interstellar 黑洞的"檐帽"上半 + 下半两层视觉效果正是这么来的。
    // 不能用 += —— 累加 20+ 次采样会炸出色阶范围(之前的 bug)。
    if (abs(p.y) < uDiskThick && r > uRs * 1.6 && r < uRs * 9.0) {
      color = max(color, sampleAccretionDisk(p));
      hitDisk = true;
    }
    // 极向喷流 + 软 X 射线冕 —— 黑洞的"动态装饰",
    // 上下两束高速粒子流 + 围绕吸积盘的扩散晕。
    // 这是吸积黑洞的标志性伴生结构(M87 黑洞照片里也能看到喷流),
    // 给静止的盘面加上不断流出的可见活动,显著提升"动态感"。
    {
      float r_xz = length(p.xz);
      float h = abs(p.y);
      // 喷流:以 y 轴为中心、半角 ~0.18 rad 的窄锥,
      // 沿轴向有规律的流动粒子(向远离黑洞方向快速漂移)。
      float angle = atan(r_xz, h);
      if (angle < 0.20 && r_xz < uRs * 3.0 && h < uRs * 10.0) {
        float core = exp(-(angle * angle) / 0.012);
        float lenFade = 1.0 - smoothstep(uRs * 2.0, uRs * 9.0, h);
        // 流动粒子 —— 沿 y 轴高速向外,亮带在 ~5 rad/s 速度传播
        float flow = 0.5 + 0.5 * sin(h * 4.5 - uTime * 5.5 + r_xz * 3.0);
        flow = pow(flow, 2.0);
        // 蓝白同步辐射颜色
        vec3 jetColor = vec3(0.45, 0.75, 1.15) * core * lenFade * (0.35 + 0.65 * flow);
        color = max(color, jetColor);
      }
      // 软 X 射线冕:围绕吸积盘的扩散晕,半径向外延伸到 ~12 Rs。
      // 垂直方向按 1/(1 + h²/r_core²) 衰减(盘附近最亮,远离变薄)。
      if (r_xz > uRs * 1.6 && r_xz < uRs * 12.0 && h < uRs * 4.0) {
        float radNorm = (r_xz - uRs * 1.6) / (uRs * 10.4);
        float heightFade = 1.0 / (1.0 + h * h / (uRs * uRs * 1.5));
        float haloPulse = 0.85 + 0.15 * sin(uTime * 2.0 - r_xz * 1.5);
        float halo = (1.0 - radNorm) * heightFade * haloPulse * 0.18;
        color = max(color, vec3(1.0, 0.55, 0.25) * halo);
      }
    }
    rd = bendByGravity(rd, p, uRs);
    t += uStepSize;
    if (t > 1000.0) break;
  }

  // 背景星图(背景 cubeMap)
  if (!hitDisk) {
    color += textureCube(uStars, rd).rgb * 0.9;
  }

  gl_FragColor = vec4(color, 1.0);
}
