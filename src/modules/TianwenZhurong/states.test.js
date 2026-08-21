import { describe, it, expect } from 'vitest';
import { tickStateMachine, EDL_STATES, ROVER_STATES, modeAt } from './states.js';

describe('TianwenZhurong state machine', () => {
  it('EDL starts at entry', () => {
    expect(tickStateMachine(EDL_STATES, 0).name).toBe('entry');
  });
  it('EDL is in retro at t=160', () => {
    expect(tickStateMachine(EDL_STATES, 160).name).toBe('retro');
  });
  it('EDL reaches hover at t=210', () => {
    expect(tickStateMachine(EDL_STATES, 210).name).toBe('hover');
  });
  it('EDL ends in land at t>280', () => {
    expect(tickStateMachine(EDL_STATES, 320).name).toBe('land');
  });
  it('Rover starts at ramp', () => {
    expect(tickStateMachine(ROVER_STATES, 0).name).toBe('rampDeploy');
  });
  it('Rover reaches traverse at t=60', () => {
    expect(tickStateMachine(ROVER_STATES, 60).name).toBe('traverse');
  });
  it('modeAt returns edl below 280 and rover at/above', () => {
    expect(modeAt(0)).toBe('edl');
    expect(modeAt(279)).toBe('edl');
    expect(modeAt(280)).toBe('rover');
  });
});
