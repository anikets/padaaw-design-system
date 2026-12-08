// After vite build and tsc: copy the standalone CSS files into dist, for apps
// and pages that want only the tokens (no React) or the font import.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
for (const [from, to] of [
  ['src/styles/tokens.css', 'dist/tokens.css'],
  ['src/styles/fonts.css', 'dist/fonts.css'],
]) {
  fs.copyFileSync(path.join(root, from), path.join(root, to));
}
console.log('build: copied tokens.css and fonts.css to dist');
