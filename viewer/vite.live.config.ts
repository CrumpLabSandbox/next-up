// Builds the viewer alone (no copied runs) into dist-live/ for scripts/serve-live.mjs.
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const at = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  root: at('.'),
  base: './',
  build: {
    outDir: at('../dist-live'),
    emptyOutDir: true,
    target: 'es2022',
    chunkSizeWarningLimit: 1500,
    rollupOptions: { input: { main: at('./index.html'), host: at('./engine-host.html') } },
  },
});
