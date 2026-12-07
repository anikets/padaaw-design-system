// Builds public/brand/*.svg from brand/logo.json, brand/wordmark.json and the
// colour tokens. The Logo component draws the same shapes from the same JSON;
// these files are for places without React: favicons, print, the Claude design
// system, partner decks. Run: npm run brand
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const logo = read('brand/logo.json');
const wordmark = read('brand/wordmark.json');
const tokens = read('tokens/tokens.json');
const outDir = path.join(root, 'public/brand');

// Light-theme hex for a colour token, following aliases like "{summit}".
const colour = (name) => {
  const token = tokens.color.tokens.find((t) => t.name === name);
  if (!token) throw new Error(`Unknown colour token ${name}`);
  const value = typeof token.value === 'string' ? token.value : token.value.light;
  const alias = /^\{(.+)\}$/.exec(value);
  return alias ? colour(alias[1]) : value;
};
const BRAND_INK = colour('brand-ink');
const WHITE = colour('overlay-ink');
const SUMMIT = colour('summit');

// The mark: mountain with the route and a ring around the summit cut out, then the dot.
function markShapes({ fill, dot, small = false, id }) {
  const g = small ? logo.small : logo.mark;
  const { cx, cy, r, gap } = g.summit;
  const size = logo.grid;
  const cutRoute = small
    ? ''
    : `<path d="${g.route}" fill="none" stroke="#000" stroke-width="${g.routeWidth}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return [
    `<mask id="${id}" maskUnits="userSpaceOnUse" x="-10" y="-10" width="${size + 20}" height="${size + 20}">`,
    `<rect x="-10" y="-10" width="${size + 20}" height="${size + 20}" fill="#fff"/>`,
    cutRoute,
    `<circle cx="${cx}" cy="${cy}" r="${r + gap}" fill="#000"/>`,
    `</mask>`,
    `<g mask="url(#${id})"><path d="${g.mountain}" fill="${fill}" stroke="${fill}" stroke-width="${g.mountainStroke}" stroke-linejoin="round"/></g>`,
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${dot}"/>`,
  ].join('');
}

const svg = (viewBox, body, title = 'Padaaw') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;

const round = (n) => Math.round(n * 100) / 100;

// Lockup layout, shared with the component (see lockupLayout in Logo.tsx).
const b = logo.mark.bounds;
const scale = (logo.lockup.ascenderShare * b.height) / -wordmark.bounds.minY;
const wordX = b.x + b.width + logo.lockup.gap - wordmark.bounds.minX * scale;
const baseline = b.y + b.height;
const lockupWidth = b.width + logo.lockup.gap + (wordmark.bounds.maxX - wordmark.bounds.minX) * scale;
const lockupHeight = b.height + wordmark.bounds.maxY * scale;
const lockupViewBox = `${b.x} ${b.y} ${round(lockupWidth)} ${round(lockupHeight)}`;
const wordmarkPath = (fill) =>
  `<path transform="translate(${round(wordX)} ${baseline}) scale(${round(scale * 10000) / 10000})" d="${wordmark.path}" fill="${fill}"/>`;

// App icon: brand-ink tile, white mark centred on its visual bounds.
const appIcon = (small) => {
  const g = small ? logo.small : logo.mark;
  const size = logo.grid;
  const radius = (parseFloat(tokens.radius.tokens.find((t) => t.name === 'radius-icon').value) / 100) * size;
  const k = logo.appIcon.markScale;
  const bounds = small
    ? { x: 4, y: g.summit.cy - g.summit.r, width: 112, height: 104 - (g.summit.cy - g.summit.r) }
    : b;
  const cx = bounds.x + bounds.width / 2;
  const cy = bounds.y + bounds.height / 2;
  return svg(
    `0 0 ${size} ${size}`,
    `<rect width="${size}" height="${size}" rx="${round(radius)}" fill="${BRAND_INK}"/>` +
      `<g transform="translate(${size / 2} ${size / 2}) scale(${k}) translate(${-cx} ${-cy})">` +
      markShapes({ fill: WHITE, dot: SUMMIT, small, id: 'padaaw-cut' }) +
      `</g>`,
  );
};

const markViewBox = `0 0 ${logo.grid} ${logo.grid}`;
const files = {
  'padaaw-mark.svg': svg(markViewBox, markShapes({ fill: BRAND_INK, dot: SUMMIT, id: 'padaaw-cut' })),
  'padaaw-mark-white.svg': svg(markViewBox, markShapes({ fill: WHITE, dot: SUMMIT, id: 'padaaw-cut' })),
  'padaaw-mark-mono.svg': svg(markViewBox, markShapes({ fill: BRAND_INK, dot: BRAND_INK, id: 'padaaw-cut' })),
  'padaaw-lockup.svg': svg(
    lockupViewBox,
    markShapes({ fill: BRAND_INK, dot: SUMMIT, id: 'padaaw-cut' }) + wordmarkPath(BRAND_INK),
  ),
  'padaaw-lockup-white.svg': svg(
    lockupViewBox,
    markShapes({ fill: WHITE, dot: SUMMIT, id: 'padaaw-cut' }) + wordmarkPath(WHITE),
  ),
  'padaaw-app-icon.svg': appIcon(false),
  'favicon.svg': appIcon(true),
};

fs.mkdirSync(outDir, { recursive: true });
for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(outDir, name), content);
}
console.log(`brand: wrote ${Object.keys(files).length} files to ${path.relative(root, outDir)}`);
