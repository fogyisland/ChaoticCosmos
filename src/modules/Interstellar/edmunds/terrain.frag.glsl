precision highp float;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
uniform vec3 uSandColor;
uniform vec3 uDarkColor;
uniform vec3 uLightDir;

void main() {
  vec3 N = normalize(vNormal);
  float ndl = max(0.0, dot(N, normalize(uLightDir)));
  // 顶点色调:高处亮黄,低处深棕
  vec3 base = mix(uDarkColor, uSandColor, smoothstep(-0.1, 0.1, vElevation));
  vec3 ambient = base * 0.4;
  vec3 diffuse = base * ndl * 0.7;
  // 黄沙几乎无高光,微微镜面
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 H = normalize(V + normalize(uLightDir));
  float spec = pow(max(0.0, dot(N, H)), 32.0) * 0.1;
  vec3 col = ambient + diffuse + vec3(1.0, 0.9, 0.6) * spec;
  gl_FragColor = vec4(col, 1.0);
}
