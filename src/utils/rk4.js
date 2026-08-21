/**
 * Classical 4th-order Runge-Kutta. Mutates `state` in place.
 * @param {(s: Float64Array) => Float64Array} derivs
 * @param {Float64Array} state
 * @param {number} dt
 */
export function rk4Step(derivs, state, dt) {
  const n = state.length;
  const k1 = derivs(state);
  const half = new Float64Array(n);
  for (let i = 0; i < n; i++) half[i] = state[i] + (dt / 2) * k1[i];
  const k2 = derivs(half);
  for (let i = 0; i < n; i++) half[i] = state[i] + (dt / 2) * k2[i];
  const k3 = derivs(half);
  const full = new Float64Array(n);
  for (let i = 0; i < n; i++) full[i] = state[i] + dt * k3[i];
  const k4 = derivs(full);
  for (let i = 0; i < n; i++) {
    state[i] += (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
  }
}
