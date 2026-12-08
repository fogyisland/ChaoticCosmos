/**
 * Classical 4th-order Runge-Kutta. Mutates `state` in place.
 * Optional `scratch` ({ half, full, k1, k2, k3, k4 }) avoids per-step
 * Float64Array allocations in hot simulation loops.
 *
 * @param {(s: Float64Array, out?: Float64Array) => Float64Array} derivs
 * @param {Float64Array} state
 * @param {number} dt
 * @param {{ half: Float64Array, full: Float64Array, k1: Float64Array, k2: Float64Array, k3: Float64Array, k4: Float64Array }} [scratch]
 */
export function rk4Step(derivs, state, dt, scratch) {
  const n = state.length;
  const half = scratch ? scratch.half : new Float64Array(n);
  const full = scratch ? scratch.full : new Float64Array(n);
  const halfDt = dt * 0.5;
  const sixthDt = dt / 6;

  const k1 = scratch ? derivs(state, scratch.k1) : derivs(state);
  for (let i = 0; i < n; i++) half[i] = state[i] + halfDt * k1[i];
  const k2 = scratch ? derivs(half, scratch.k2) : derivs(half);
  for (let i = 0; i < n; i++) half[i] = state[i] + halfDt * k2[i];
  const k3 = scratch ? derivs(half, scratch.k3) : derivs(half);
  for (let i = 0; i < n; i++) full[i] = state[i] + dt * k3[i];
  const k4 = scratch ? derivs(full, scratch.k4) : derivs(full);

  for (let i = 0; i < n; i++) {
    state[i] += sixthDt * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
  }
}
