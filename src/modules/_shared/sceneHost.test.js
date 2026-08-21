// @vitest-environment happy-dom
// Mock THREE.WebGLRenderer because happy-dom does not provide a real WebGL context.
vi.mock('three', async () => {
  const actual = await vi.importActual('three');
  return {
    ...actual,
    WebGLRenderer: class {
      constructor() {
        this.domElement = document.createElement('canvas');
      }
      setPixelRatio() {}
      setSize() {}
      dispose() {}
      render() {}
    },
  };
});

import { describe, it, expect, vi } from 'vitest';
import { createSceneHost } from './sceneHost.js';

describe('createSceneHost', () => {
  it('attaches a canvas to the host element', () => {
    const el = document.createElement('div');
    Object.defineProperty(el, 'clientWidth', { value: 100, writable: true });
    Object.defineProperty(el, 'clientHeight', { value: 100, writable: true });
    const scene = {};
    const camera = { aspect: 1, updateProjectionMatrix: vi.fn() };
    const host = createSceneHost(el, scene, camera, () => {});
    expect(el.contains(host.renderer.domElement)).toBe(true);
    host.dispose();
  });

  it('responds to resize callback', () => {
    let latest = null;
    const el = document.createElement('div');
    Object.defineProperty(el, 'clientWidth', { value: 100, writable: true });
    Object.defineProperty(el, 'clientHeight', { value: 100, writable: true });
    const scene = {};
    const camera = { aspect: 1, updateProjectionMatrix: vi.fn() };
    const host = createSceneHost(el, scene, camera, (w, h) => { latest = [w, h]; });
    el.clientWidth = 200; el.clientHeight = 150;
    host.onResize();
    expect(latest).toEqual([200, 150]);
    host.dispose();
  });
});