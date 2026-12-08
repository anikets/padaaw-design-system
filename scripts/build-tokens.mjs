// Builds src/styles/tokens.css from tokens/tokens.json and tokens/motion.json.
//
// Output, in this order:
//   :root, [data-theme="light"] { colour and shadow tokens for the first theme }
//   [data-theme="dark"]         { only the tokens that differ, plus aliases }
//   :root                       { fonts, spacing, radius, focus, layout, motion, type variables }
//   .pd-text-<name>             { one class per type style, built from its variables }
//
// tokens.css is generated and gitignored: tokens.json is the only source of truth.
// Run: npm run tokens (it also runs before storybook, test and build).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tokensPath = path.join(root, 'tokens/tokens.json');
const motionPath = path.join(root, 'tokens/motion.json');
const outPath = path.join(root, 'src/styles/tokens.css');

// Sync reads and writes keep a build script simple: one straight path, and any
// error stops the script with a non-zero exit code, so `npm run storybook`
// and CI stop too instead of carrying on with a stale tokens.css.
const readJson = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Error(`Could not read ${path.relative(root, file)}: ${error.message}`);
  }
};

const tokens = readJson(tokensPath);
const motion = readJson(motionPath);

const themeIds = tokens.color.themes.map((theme) => theme.id);
const [firstTheme] = themeIds;

// A value is either one string for every theme, or an object keyed by theme id.
// A theme without its own value falls back to the first theme.
const valueFor = (token, theme) =>
  typeof token.value === 'string' ? token.value : (token.value[theme] ?? token.value[firstTheme]);

// "{summit}" -> "var(--summit)". Pointing at the variable (rather than copying
// #ffb000) keeps the link alive in the browser: if anything overrides --summit
// at runtime, --route follows. It also handles aliases of aliases for free.
const ALIAS = /^\{([A-Za-z0-9_.-]+)\}$/;
const themed = [...tokens.color.tokens, ...(tokens.shadow?.tokens ?? [])];
const themedNames = new Set(themed.map((token) => token.name));

const toCss = (value, tokenName) => {
  const match = ALIAS.exec(value);
  if (!match) return value;
  if (!themedNames.has(match[1])) throw new Error(`--${tokenName} points at {${match[1]}}, which doesn't exist`);
  return `var(--${match[1]})`;
};

const declaration = (name, value) => `  --${name}: ${value};`;
const block = (selector, lines) => `${selector} {\n${lines.join('\n')}\n}`;

// Theme blocks. The first theme declares everything; later themes only what differs.
const themeBlocks = themeIds.map((theme, index) => {
  const lines = [`  color-scheme: ${theme === 'dark' ? 'dark' : 'light'};`];
  for (const token of themed) {
    const value = valueFor(token, theme);
    const isAlias = ALIAS.test(value);
    if (index > 0 && !isAlias && value === valueFor(token, firstTheme)) continue;
    lines.push(declaration(token.name, toCss(value, token.name)));
  }
  const selector = index === 0 ? `:root,\n[data-theme="${theme}"]` : `[data-theme="${theme}"]`;
  return block(selector, lines);
});

// Theme-independent tokens. Font families use --font-<key> so the names match
// what the Padaaw design system in Claude generates from the same file.
const flatFamilies = ['spacing', 'radius', 'focus', 'layout'];

// Type styles. Each style gets variables (so one property can be used alone or
// resized in a media query) and a .pd-text-<name> class built from them.
// A style's own `family` wins over its group's.
const typeStyles = tokens.type.groups.flatMap((group) =>
  group.styles.map((style) => ({ ...style, family: style.family ?? group.family })),
);
for (const style of typeStyles) {
  if (!tokens.type.families[style.family]) {
    throw new Error(`type style ${style.name} uses family "${style.family}", which doesn't exist`);
  }
}

const typeLines = typeStyles.flatMap((style) => [
  declaration(`text-${style.name}-size`, style.fontSize),
  declaration(`text-${style.name}-line`, style.lineHeight),
  declaration(`text-${style.name}-weight`, style.fontWeight),
  ...(style.letterSpacing ? [declaration(`text-${style.name}-tracking`, style.letterSpacing)] : []),
]);

const typeClasses = typeStyles.map((style) =>
  block(`.pd-text-${style.name}`, [
    `  font-family: var(--font-${style.family});`,
    `  font-size: var(--text-${style.name}-size);`,
    `  line-height: var(--text-${style.name}-line);`,
    `  font-weight: var(--text-${style.name}-weight);`,
    ...(style.letterSpacing ? [`  letter-spacing: var(--text-${style.name}-tracking);`] : []),
    ...(style.textTransform ? [`  text-transform: ${style.textTransform};`] : []),
  ]),
);

const staticLines = [
  ...Object.entries(tokens.type.families).map(([key, stack]) => declaration(`font-${key}`, stack)),
  ...flatFamilies.flatMap((family) => (tokens[family]?.tokens ?? []).map((t) => declaration(t.name, t.value))),
  ...motion.tokens.map((t) => declaration(t.name, t.value)),
  ...typeLines,
];

const css = [
  '/* Generated by scripts/build-tokens.mjs from tokens/tokens.json and tokens/motion.json. Do not edit. */',
  ...themeBlocks,
  block(':root', staticLines),
  '/* Type styles */',
  ...typeClasses,
  '',
].join('\n\n');

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, css);
console.log(
  `tokens: wrote ${path.relative(root, outPath)} (${themed.length} themed, ${staticLines.length} static, ${typeClasses.length} type classes)`,
);
