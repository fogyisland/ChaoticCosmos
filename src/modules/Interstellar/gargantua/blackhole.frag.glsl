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
// 4 个 octave 的 FBM —— 4 层细节叠加,内圈放大倍数更高(密集)
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p *= 2.0;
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

// 吸积盘采样:FBM 噪声纹理 + 三段色温(亮白→橙黄→暗橙红)+ 多普勒 + Kepler 公转
vec3 sampleAccretionDisk(vec3 p) {
  float r = length(p.xz);
  if (r < uRs * 1.6 || r > uRs * 9.0) return vec3(0);
  float t = atan(p.z, p.x);

  // Kepler 公转:内圈快外圈慢,角速度 ∝ 1/r^1.5
  // 同一圈内的颗粒同速旋转,不同圈有差速 —— 真实吸积盘的视觉
  float omega = 1.2 / pow(r / uRs, 1.5);

  // FBM 噪声 — 角度方向随时间"流动",径向放大倍数高(内圈颗粒更细密)
  vec2 noiseUV = vec2(r * 3.0, t * 2.5 - uTime * omega);
  float n = fbm(noiseUV);

  // 多普勒:朝向相机的轨道分量更亮
  vec3 orbitDir = normalize(vec3(-p.z, 0.0, p.x));
  float doppler = max(0.0, dot(orbitDir, normalize(uCameraPos - p)));

  // 色温:内圈极热(亮白) → 中圈(橙黄) → 外圈(暗橙红)
  // 三段插值,符合真实吸积盘的色温梯度
  vec3 innerHot = vec3(1.0, 0.96, 0.85);
  vec3 midWarm = vec3(1.0, 0.72, 0.35);
  vec3 outerCool = vec3(0.80, 0.25, 0.08);
  float tempNorm = clamp((r / uRs - 1.6) / 7.4, 0.0, 1.0);
  vec3 col = mix(innerHot, midWarm, smoothstep(0.0, 0.45, tempNorm));
  col = mix(col, outerCool, smoothstep(0.45, 1.0, tempNorm));

  // 噪声调制亮度(0.5..1.1) + 多普勒(0.7..1.2) + 总亮度
  col *= (0.5 + 0.6 * n) * (0.7 + 0.5 * doppler) * uDiskBright;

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
    // Assign (not +=) — each pixel picks the brightest disk crossing,
    // not the sum across all of them. The previous `+=` accumulated
    // 20+ samples per pixel, blowing past tone-mapping range.
    if (abs(p.y) < uDiskThick && r > uRs * 1.6 && r < uRs * 9.0) {
      color = sampleAccretionDisk(p);
      hitDisk = true;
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
