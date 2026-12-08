// Builds the files of the Padaaw design system in Claude: npm run claude-ds.
//
// Output: build/claude-design-system/project/, laid out as the Design System
// artifact type expects. Claude publishes these files to the artifact; the
// logo SVGs under assets/Logos/ go up as uploads, the rest as files. The
// index (project/design-system.json) is not written here: it holds the
// artifact's upload ids, so Claude reads it from the artifact and updates it.
//
// Sources:
//   tokens/tokens.json             -> tokens.json (meta rewritten for the sync)
//   design-system/README.md        -> README.md (motion and format tables filled in)
//   design-system/components/**    -> components/** (guidelines, previews, cover)
//   design-system/assets/**        -> assets/** (group notes)
//   public/brand/*.svg             -> assets/Logos/*.svg
//   build/claude-bundle/           -> components/bundle.js, bundle.css (vite.claude.config.ts)
//   dist/types/src/**.d.ts         -> components/index.d.ts (tsc -p tsconfig.lib.json)
//   src/styles/tokens.css          -> the part of it the page doesn't generate, into bundle.css
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'build/claude-design-system/project');
const from = (...parts) => path.join(root, ...parts);
const read = (...parts) => fs.readFileSync(from(...parts), 'utf8');

const write = (rel, content) => {
  const file = path.join(out, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};

const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();

// The components the bundle exports, with their story group and source file.
const COMPONENTS = [
  ['Button', 'Components', 'src/components/Button/Button.tsx'],
  ['Tag', 'Components', 'src/components/Tag/Tag.tsx'],
  ['Stat', 'Components', 'src/components/Stat/Stat.tsx'],
  ['TrekCard', 'Components', 'src/components/TrekCard/TrekCard.tsx'],
  ['Logo', 'Brand', 'src/components/Logo/Logo.tsx'],
  ['LowerThird', 'Video and social', 'src/video/LowerThird/LowerThird.tsx'],
  ['SocialPost', 'Video and social', 'src/video/SocialPost/SocialPost.tsx'],
];

fs.rmSync(out, { recursive: true, force: true });

// tokens.json, with a meta block that records where and when it came from.
const tokens = JSON.parse(read('tokens/tokens.json'));
const branch = git('rev-parse', '--abbrev-ref', 'HEAD');
const sha = git('rev-parse', '--short', 'HEAD');
const dirty = git('status', '--porcelain') !== '';
tokens.meta = {
  source: 'github',
  repo: 'anikets/padaaw-design-system',
  ref: `${branch}@${sha}${dirty ? '+local changes' : ''}`,
  paths: {
    tokens: ['tokens/tokens.json', 'tokens/motion.json'],
    assets: ['public/brand'],
    docs: ['docs/BRAND.md', 'design-system/README.md'],
  },
  components: Object.fromEntries(COMPONENTS.map(([name, , file]) => [name, file])),
  synced: new Date().toISOString().slice(0, 10),
  decided: tokens.meta?.decided,
};
write('tokens.json', `${JSON.stringify(tokens, null, 2)}\n`);

// README: fill in the tables kept in code, so they can't drift.
const motion = JSON.parse(read('tokens/motion.json'));
const motionTable = [
  '| Token | Value | Use |',
  '| --- | --- | --- |',
  ...motion.tokens.map((t) => `| \`${t.name}\` | \`${t.value}\` | ${t.usage} |`),
].join('\n');

const { formatList } = await import(from('src/video/formats.ts'));
const formatTable = [
  '| Format | Canvas (px) | Safe zone (top, right, bottom, left) | Use |',
  '| --- | --- | --- | --- |',
  ...formatList.map(
    (f) =>
      `| \`${f.id}\` ${f.name} | ${f.width} x ${f.height} | ${[f.safeZone.top, f.safeZone.right, f.safeZone.bottom, f.safeZone.left].join(', ')} | ${f.usage} |`,
  ),
].join('\n');

let readme = read('design-system/README.md');
for (const [marker, table] of [
  ['<!-- generated:motion -->', motionTable],
  ['<!-- generated:formats -->', formatTable],
]) {
  if (!readme.includes(marker)) throw new Error(`design-system/README.md has no ${marker}`);
  readme = readme.replace(marker, table);
}
write('README.md', readme);

// Component guidelines, previews and the cover. Previews may use {{trek-photo}}
// for the sample photo; it becomes a data: URI because previews fetch nothing.
const trekPhoto = `data:image/svg+xml;base64,${fs.readFileSync(from('.storybook/assets/trek-photo.svg')).toString('base64')}`;
const copyTree = (srcDir, destDir) => {
  for (const entry of fs.readdirSync(from(srcDir), { withFileTypes: true, recursive: true })) {
    if (!entry.isFile()) continue;
    const abs = path.join(entry.parentPath, entry.name);
    const rel = path.relative(from(srcDir), abs);
    let text = fs.readFileSync(abs, 'utf8');
    text = text.replaceAll('{{trek-photo}}', trekPhoto);
    write(path.join(destDir, rel), text);
  }
};
copyTree('design-system/components', 'components');
copyTree('design-system/assets', 'assets');

for (const [name] of COMPONENTS) {
  for (const file of ['README.md', 'preview.html']) {
    if (!fs.existsSync(path.join(out, 'components', name, file))) {
      throw new Error(`design-system/components/${name}/${file} is missing`);
    }
  }
}

// Logo files, as they ship in the package.
for (const file of fs.readdirSync(from('public/brand'))) {
  if (file.endsWith('.svg')) fs.copyFileSync(from('public/brand', file), path.join(out, 'assets/Logos', file));
}

// bundle.js: the header names the namespace and the components, in display order.
const bundle = read('build/claude-bundle/bundle.js');
if (/<\/script|<!--/i.test(bundle)) throw new Error('bundle.js contains </script or <!--, which would break inlining');
const header = { format: 4, namespace: 'Padaaw', components: COMPONENTS.map(([name]) => ({ name })) };
write('components/bundle.js', `/* @ds-bundle: ${JSON.stringify(header)} */\n${bundle}`);

// bundle.css: what the page's own tokens.css doesn't declare (the font import,
// motion and --text-* variables, the .pd-text-* classes the components use),
// then the component styles. Every value tokens.json holds is left to the page,
// so an edit on the page reaches the previews.
const tokensCss = read('src/styles/tokens.css');
const extraVars = tokensCss
  .split('\n')
  .filter((line) => /^ {2}--(text-|duration-|ease-)/.test(line));
const typeClasses = tokensCss.slice(tokensCss.indexOf('/* Type styles */'));
if (!extraVars.length || !typeClasses.includes('.pd-text-')) {
  throw new Error('src/styles/tokens.css has changed shape: update build-claude-ds.mjs');
}
const fontImport = read('src/styles/fonts.css')
  .split('\n')
  .find((line) => line.startsWith('@import'));
const bundleCss = [
  fontImport,
  '/* Padaaw: generated by scripts/build-claude-ds.mjs. Variables the page does not generate from tokens.json. */',
  `:root {\n${extraVars.join('\n')}\n}`,
  typeClasses.trim(),
  '/* Component styles */',
  read('build/claude-bundle/bundle.css').trim(),
  '',
].join('\n\n');
if (/<\/style/i.test(bundleCss)) throw new Error('bundle.css contains </style');
write('components/bundle.css', bundleCss);

// index.d.ts: the props of everything on window.Padaaw, as documentation.
const dts = (rel) =>
  read('dist/types/src', rel)
    .split('\n')
    .filter((line) => !/^import /.test(line) && line !== 'export {};')
    .join('\n')
    .replace(/^export default (\w+);$/m, 'export { $1 };')
    .replace(/import\("react"\)\./g, 'React.')
    .trim();

const tokensDts = read('dist/types/src/tokens/index.d.ts');
const tokenHelpers = tokensDts
  .slice(tokensDts.indexOf('export type ThemeId'))
  .replace('export {};', '')
  .trim();

const indexDts = [
  '// Types of window.Padaaw, the components bundle. Documentation only.',
  '// In a codebase, install the package instead: npm i github:anikets/padaaw-design-system',
  ...COMPONENTS.map(([, , file]) => dts(file.replace(/^src\//, '').replace(/\.tsx$/, '.d.ts'))),
  dts('components/Stat/format.d.ts'),
  dts('video/formats.d.ts'),
  dts('video/useFitText.d.ts'),
  '/** tokens.json as an object (the same file as project/tokens.json). */\nexport declare const tokens: Record<string, any>;',
  '/** tokens/motion.json: durations and easings. */\nexport declare const motion: { note: string; tokens: { name: string; value: string; usage: string }[] };',
  tokenHelpers,
  '',
].join('\n\n');
write('components/index.d.ts', indexDts);

// Report what was written, for the publish step.
const files = fs
  .readdirSync(out, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => path.relative(out, path.join(entry.parentPath, entry.name)))
  .sort();
console.log(`claude-ds: wrote ${files.length} files to ${path.relative(root, out)} from ${tokens.meta.ref}`);
for (const file of files) console.log(`  ${file}`);
