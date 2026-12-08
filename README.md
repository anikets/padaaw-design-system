# Padaaw design system

Tokens, React components, the logo and video formats for Padaaw (trek GPS and photos into films). Storybook documents all of it.

## Install

The package isn't on npm. Install it from GitHub; npm builds it on install (the `prepare` script):

```sh
npm i github:anikets/padaaw-design-system
# a branch or tag: npm i github:anikets/padaaw-design-system#v0.1.0
```

React 19 is a peer dependency.

If npm warns that `padaaw-design-system` has install scripts not covered by `allowScripts`, that is the `prepare` build. Allow it with `npm install-scripts approve padaaw-design-system` if your npm blocks it.

## Use

Import the CSS once, at the root of the app, then the components:

```tsx
import 'padaaw-design-system/fonts.css'; // Google Fonts: Teko, Plus Jakarta Sans, Mukta
import 'padaaw-design-system/styles.css'; // tokens, type classes and component styles
import { Button, Logo, TrekCard } from 'padaaw-design-system';

export function Header() {
  return (
    <header>
      <Logo variant="lockup" size={32} />
      <Button text="Make my trek film" variant="summit" href="/start" />
    </header>
  );
}
```

Light theme is the default. Set `data-theme="dark"` on `<html>` (or on any element) to switch everything inside it.

### What's in the package

| Import | What |
| --- | --- |
| `Button`, `Logo`, `Tag`, `Stat`, `TrekCard` | Web components |
| `LowerThird`, `SocialPost`, `formats`, `safeArea`, `typeScale`, `useFitText` | Video and social: canvases, safe zones, captions |
| `tokens`, `motion`, `resolveToken`, `typeStyle`, `typeStyles`, ... | Token values for JavaScript, such as canvas or video frame code |
| `formatFigure` | Indian digit grouping: `formatFigure(123456)` gives `1,23,456` |
| `padaaw-design-system/styles.css` | Everything the components need |
| `padaaw-design-system/tokens.css` | Only the CSS variables and `.pd-text-*` classes, for pages without React |
| `padaaw-design-system/fonts.css` | The Google Fonts import |
| `padaaw-design-system/tokens.json` | The source tokens |
| `padaaw-design-system/brand/*.svg` | Logo files: mark, lockup, app icon, favicon |

### Tokens in CSS

```css
.panel {
  background: var(--bg-subtle);
  color: var(--ink);
  padding: var(--space-5);
  border-radius: var(--radius-s);
  composes: pd-text-body from global; /* in a CSS Module; or className="pd-text-body" */
}
```

Never use raw hex values or font names; use the variables. Type styles are classes (`.pd-text-h1`) and variables (`--text-h1-size`, `--text-h1-line`, `--text-h1-weight`, `--text-h1-tracking`).

### Tokens in JavaScript (canvas, video)

```ts
import { formats, resolveToken, typeStyle, typeScale } from 'padaaw-design-system';

const reel = formats.reel; // 1080 x 1920, safe zone 220 / 160 / 420 / 64
const amber = resolveToken('route', 'light'); // '#ffb000'
const title = typeStyle('video-title'); // { fontSize: '180px', fontFamily: 'Teko, ...', ... }
const k = typeScale(formats.og); // type sizes are for 1080 px canvases
```

### Video renderers

`SocialPost` renders at the real pixel size of its format (`scale={1}`); screenshot it for export. `LowerThird` animates in with CSS; pass `animate={false}` when a renderer drives the timing frame by frame.

## Develop

Node 24 (`.nvmrc`).

| Script | What it does |
| --- | --- |
| `npm run storybook` | Storybook on port 6006 |
| `npm run tokens` | `tokens/*.json` to `src/styles/tokens.css` (generated, gitignored; runs before storybook, test and build) |
| `npm run brand` | `brand/*.json` to `public/brand/*.svg` (committed) |
| `npm run claude-ds` | The files of the Padaaw design system in Claude, in `build/claude-design-system/` (see `docs/PROGRESS.md`) |
| `npm run check` | Contrast check, lint, typecheck and every story as a browser test with axe |
| `npm run contrast` | Every text and border pair against WCAG AA in both themes |
| `npm test` | Stories as Vitest browser tests (needs `npx playwright install chromium` once) |
| `npm run build` | Library build to `dist/` |
| `npm run build-storybook` | Static Storybook in `storybook-static/` |

`tokens/tokens.json` is the single source of truth. Change a value there and everything follows. `docs/BRAND.md` records the brand decisions; `docs/PROGRESS.md` records what was built and what is left.
