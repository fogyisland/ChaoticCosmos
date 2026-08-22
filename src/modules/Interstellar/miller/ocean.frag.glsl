precision highp float;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
uniform vec3 uWaterColor;
uniform vec3 uDeepColor;
uniform float uCaustics;
uniform samplerCube uBackground;
uniform float uTime;

void main() {
  vec3 viewDir = normalize(vWorldPos - cameraPosition);
  vec3 N = normalize(vNormal);
  float fresnel = pow(1.0 - max(0.0, dot(-viewDir, N)), 3.0);
  // 反射方向采样背景 cubeMap
  vec3 R = reflect(viewDir, N);
  vec3 sky = textureCube(uBackground, R).rgb;
  // 水体颜色基于高度
  vec3 water = mix(uDeepColor, uWaterColor, smoothstep(-0.3, 0.3, vElevation));
  // 焦散(简化:基于 sin 时变 + 位置)
  float caustic = sin(uTime * 1.2 + vWorldPos.x * 5.0) * sin(uTime * 1.5 + vWorldPos.z * 5.0);
  caustic = max(0.0, caustic) * uCaustics;
  water += vec3(caustic * 0.6);
  // Fresnel 混合反射
  vec3 col = mix(water, sky, fresnel * 0.7);
  gl_FragColor = vec4(col, 1.0);
}