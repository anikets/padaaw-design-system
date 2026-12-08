// Library build: npm run build -> dist/index.js and dist/styles.css.
// Kept apart from vite.config.ts because Storybook and Vitest read that file.
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const dirname = import.meta.dirname;

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: path.join(dirname, 'src/lib-entry.ts'),
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'styles',
    },
    rolldownOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
    // public/brand ships through package.json exports, not inside dist
    copyPublicDir: false,
    sourcemap: true,
  },
});
