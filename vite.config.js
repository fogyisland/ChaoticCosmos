import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// 小红书小工具容器只支持经典 <script src>（无 type="module"、无 import/export）。
// 当 XHS_BUILD=1 时启用 viteSingleFile 把所有 JS/CSS 打进单 HTML 内的经典脚本，
// 以满足 zip-artifact-spec §3 的 CSP 约束。其他构建保持原 chunk 行为不变。
const xhs = process.env.XHS_BUILD === '1';

export default defineConfig({
  plugins: xhs
    ? [react(), viteSingleFile()]
    : [react()],
  base: './',
  build: xhs
    ? {
        target: 'es2017',
        assetsInlineLimit: 100_000_000,
        cssCodeSplit: false,
        chunkSizeWarningLimit: 100_000_000,
        rollupOptions: {
          output: { inlineDynamicImports: true, manualChunks: undefined },
        },
      }
    : {
        target: 'es2020',
        assetsInlineLimit: 4096,
        chunkSizeWarningLimit: 800,
        rollupOptions: {
          output: {
            manualChunks: {
              three: ['three'],
              react: ['react', 'react-dom'],
            },
          },
        },
      },
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
});
