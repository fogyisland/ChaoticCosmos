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

// Schwarzschild 偏折近似:bend ray toward singularity by 1.5 * Rs / r
vec3 bendByGravity(vec3 rd, vec3 p, float Rs) {
  vec3 toCenter = -p;
  float r = length(toCenter);
  if (r < 0.01) return rd;
  toCenter /= r;
  float bend = uLensStrength * 1.5 * Rs / (r * r);
  return normalize(rd + toCenter * bend);
}

// 吸积盘采样:基于半径 r 算色温 + 切向速度多普勒
vec3 sampleAccretionDisk(vec3 p) {
  float r = length(p.xz);
  if (r < uRs * 1.6 || r > uRs * 9.0) return vec3(0);
  float t = atan(p.z, p.x);
  // 多普勒:朝向相机方向更亮
  vec3 orbitDir = normalize(vec3(-p.z, 0.0, p.x));
  float doppler = max(0.0, dot(orbitDir, normalize(uCameraPos - p)));
  // Bounded temp — original `1/(r/uRs - 1.6)` blows up at the inner
  // radius (1/0.1 = 10), and combined with multi-pass accumulation
  // it pushes pixels far past the [0,1] range ACES can compress.
  float temp = clamp(1.0 / (r / uRs - 1.6), 0.0, 4.0);
  vec3 hot = vec3(1.0, 0.9, 0.7) * (0.6 + 0.3 * temp);
  vec3 cool = vec3(1.0, 0.5, 0.2);
  vec3 col = mix(cool, hot, smoothstep(0.0, 4.0, temp));
  col *= (0.7 + 0.5 * doppler) * uDiskBright;
  // 旋转条纹:5 条明暗交替的辐条,顺时针公转,给画面"活着"的感觉
  float spokes = 0.75 + 0.25 * sin(t * 5.0 - uTime * 1.2);
  // 内圈更活跃的湍流闪烁(对靠近事件视界的半径加权)
  float flicker = 1.0 + 0.12 * sin(t * 11.0 + uTime * 4.0) * smoothstep(uRs * 3.0, uRs * 1.6, r);
  col *= spokes * flicker;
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
