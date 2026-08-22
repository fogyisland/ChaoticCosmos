varying vec2 vUv;
void main() {
  vUv = uv;
  // PlaneGeometry(2,2) 覆盖 NDC,直接给 gl_Position
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
