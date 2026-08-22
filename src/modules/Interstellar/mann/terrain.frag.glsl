precision highp float;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
uniform vec3 uIceColor;
uniform vec3 uSnowColor;
uniform vec3 uLightDir;

void main() {
  vec3 N = normalize(vNormal);
  float ndl = max(0.0, dot(N, normalize(uLightDir)));
  // 高处偏白(积雪)
  vec3 base = mix(uIceColor, uSnowColor, smoothstep(0.05, 0.2, vElevation));
  // 漫反射 + 环境光
  vec3 ambient = base * 0.3;
  vec3 diffuse = base * ndl * 0.8;
  // 高光(冰面光滑)
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 H = normalize(V + normalize(uLightDir));
  float spec = pow(max(0.0, dot(N, H)), 64.0) * 0.4;
  vec3 col = ambient + diffuse + vec3(1.0, 0.95, 1.0) * spec;
  gl_FragColor = vec4(col, 1.0);
}
