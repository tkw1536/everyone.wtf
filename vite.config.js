import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const r = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: r('./index.html'),
        dhmo: r('./dhmo.html'),
        facepalm: r('./facepalm.html'),
        wat: r('./wat.html'),
      },
    },
  },
});
