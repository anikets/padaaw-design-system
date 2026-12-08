// Bundle for the Padaaw design system in Claude: npm run claude-ds.
// One classic script (IIFE) that reads window.React and window.ReactDOM and
// assigns window.Padaaw, plus the component stylesheet. Kept apart from
// vite.config.ts (Storybook, Vitest) and vite.lib.config.ts (the npm package).
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const dirname = import.meta.dirname;

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { 'react/jsx-runtime': path.join(dirname, 'scripts/claude/jsx-runtime.js') },
  },
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: 'build/claude-bundle',
    emptyOutDir: true,
    copyPublicDir: false,
    lib: {
      entry: path.join(dirname, 'src/index.ts'),
      formats: ['iife'],
      name: 'Padaaw',
      fileName: () => 'bundle.js',
      cssFileName: 'bundle',
    },
    rolldownOptions: {
      external: ['react', 'react-dom'],
      output: { globals: { react: 'React', 'react-dom': 'ReactDOM' } },
    },
  },
});
