export const EDL_STATES = [
  { name: 'entry',    from: 0,   to: 50,  label: '进入大气层' },
  { name: 'parachute',from: 50,  to: 110, label: '超音速开伞' },
  { name: 'shield',   from: 110, to: 155, label: '抛防热盾' },
  { name: 'retro',    from: 155, to: 210, label: '主发动机反推' },
  { name: 'hover',    from: 210, to: 250, label: '悬停避障' },
  { name: 'descend',  from: 250, to: 275, label: '缓速下降' },
  { name: 'land',     from: 275, to: Infinity, label: '软着陆' },
];

export const ROVER_STATES = [
  { name: 'rampDeploy', from: 0,   to: 20,  label: '释放坡道' },
  { name: 'egress',     from: 20,  to: 50,  label: '祝融驶离' },
  { name: 'traverse',   from: 50,  to: 120, label: '巡视探测' },
  { name: 'radarReveal',from: 120, to: Infinity, label: '浅层雷达扫描' },
];

export const EDL_END = 275;
export const ROVER_START = EDL_END + 5;

export function tickStateMachine(arr, t) {
  for (const s of arr) {
    if (t >= s.from && t < s.to) return s;
  }
  return arr[arr.length - 1];
}

export function modeAt(t) {
  return t < ROVER_START ? 'edl' : 'rover';
}
