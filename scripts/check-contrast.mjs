// Checks every text and border colour pair the components use, in every theme,
// against WCAG 2.2 AA. Fails (exit 1) if any pair drops below its minimum.
// Run: npm run contrast
//
// Minimums: 4.5 for body text, 3 for large text (24 px, or 18.66 px bold) and
// for UI boundaries such as control borders and the focus ring.
// Translucent colours (overlay-scrim) are composited over the worst case
// ground listed in `over`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tokens = JSON.parse(fs.readFileSync(path.join(root, 'tokens/tokens.json'), 'utf8'));
const themes = tokens.color.themes.map((t) => t.id);

const TEXT = 4.5;
const LARGE = 3;
const UI = 3;

// [foreground, background, minimum, where it is used]
const PAIRS = [
  ['ink', 'bg', TEXT, 'body text'],
  ['ink', 'bg-subtle', TEXT, 'text on bands'],
  ['ink', 'bg-raised', TEXT, 'neutral tag, hovered ghost button'],
  ['ink-muted', 'bg', TEXT, 'secondary text, stat labels, region'],
  ['ink-muted', 'bg-subtle', TEXT, 'disabled button'],
  ['ink-muted', 'bg-raised', TEXT, 'muted text on hover'],
  ['ink-inverse', 'ink', TEXT, 'primary button'],
  ['ink-inverse', 'ink-muted', TEXT, 'primary button hover'],
  ['on-summit', 'summit', TEXT, 'summit button and tag'],
  ['on-summit', 'summit-hover', TEXT, 'summit button hover'],
  ['summit-ink', 'bg', TEXT, 'amber as text'],
  ['glacier', 'bg', TEXT, 'links'],
  ['ink', 'glacier-tint', TEXT, 'text on info panels'],
  ['glacier', 'glacier-tint', TEXT, 'links on info panels'],
  ['on-glacier', 'glacier', TEXT, 'glacier fills'],
  ['success', 'bg', TEXT, 'success tag text'],
  ['danger', 'bg', TEXT, 'danger tag text'],
  ['overlay-ink', 'overlay-scrim', TEXT, 'text on photos', { over: '#ffffff' }],
  ['summit', 'overlay-scrim', LARGE, 'video eyebrows (28 px bold)', { over: '#ffffff' }],
  ['line-strong', 'bg', UI, 'secondary button border'],
  ['ink-muted', 'bg-raised', UI, 'secondary button border on hover'],
  ['success', 'bg', UI, 'success tag border'],
  ['danger', 'bg', UI, 'danger tag border'],
  ['focus', 'bg', UI, 'focus ring'],
  ['focus', 'bg-subtle', UI, 'focus ring on bands'],
];

const raw = (name, theme) => {
  const token = tokens.color.tokens.find((t) => t.name === name);
  if (!token) throw new Error(`Unknown colour token ${name}`);
  const value = typeof token.value === 'string' ? token.value : (token.value[theme] ?? token.value[themes[0]]);
  const alias = /^\{(.+)\}$/.exec(value);
  return alias ? raw(alias[1], theme) : value;
};

// "#rrggbb" or "rgba(r, g, b, a)" -> [r, g, b, a] with r, g, b in 0..255
const parse = (value) => {
  const hex = /^#([0-9a-f]{6})$/i.exec(value);
  if (hex) return [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16)).concat(1);
  const rgba = /^rgba?\(([^)]+)\)$/.exec(value);
  if (rgba) {
    const [r, g, b, a = 1] = rgba[1].split(',').map((part) => parseFloat(part));
    return [r, g, b, a];
  }
  throw new Error(`Can't parse colour ${value}`);
};

const over = (top, bottom) => {
  const a = top[3];
  return [0, 1, 2].map((i) => top[i] * a + bottom[i] * (1 - a)).concat(1);
};

const luminance = ([r, g, b]) => {
  const channel = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};

const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

let failures = 0;
for (const theme of themes) {
  console.log(`\n${theme}`);
  for (const [fg, bg, min, usage, options = {}] of PAIRS) {
    let background = parse(raw(bg, theme));
    if (background[3] < 1) background = over(background, parse(options.over ?? raw('bg', theme)));
    let foreground = parse(raw(fg, theme));
    if (foreground[3] < 1) foreground = over(foreground, background);
    const value = ratio(foreground, background);
    const ok = value >= min;
    if (!ok) failures += 1;
    console.log(
      `  ${ok ? 'ok  ' : 'FAIL'} ${value.toFixed(2).padStart(5)}:1 (min ${min})  ${fg} on ${bg}  ${usage}`,
    );
  }
}

if (failures) {
  console.error(`\n${failures} pair(s) below WCAG AA.`);
  process.exit(1);
}
console.log('\nAll pairs pass WCAG AA in every theme.');
