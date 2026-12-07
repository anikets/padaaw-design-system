# Progress and next steps

Last updated: 3 Dec 2026.

Goal: build the Padaaw design system (tokens, React components, Storybook) **by hand, to learn Storybook properly**. Aniket writes the code; Claude explains each concept, gives a short spec, then reviews. See `CLAUDE.md` for the working agreement and `docs/BRAND.md` for the brand decisions.

Workflow per step: new branch `step-N-<name>` from `main` → build → push → Claude opens a PR and reviews → merge.

## Stack
React 19, TypeScript 7 (native compiler, `strict` on), Vite 8, Storybook 10 (`@storybook/react-vite`) with addons docs, a11y, vitest, chromatic and mcp. Styling: **CSS Modules + CSS variables** from tokens. Node 24 (`.nvmrc`). Lint: oxlint.

## Done

### Step 1: scaffold (merged)
- Vite `react-ts` template + `npx storybook@10 init`; example stories and the Vite demo app removed.
- `strict: true` in `tsconfig.app.json`; dependencies pinned (no `"latest"`); `.nvmrc`.
- `tokens/tokens.json` (colour themes light and dark, type, spacing, radius, shadow, layout) and `tokens/motion.json` at the repo root. The JSON uses the list shape `{ name, value, usage }` that the Padaaw design system in Claude reads, so the same file can be copied there.

### Step 2: tokens to CSS variables (PR #1, merged)
- `scripts/build-tokens.mjs` (plain Node, no deps) writes `src/styles/tokens.css`:
  - `:root, [data-theme="light"]` with every colour and shadow token
  - `[data-theme="dark"]` with only what differs, plus aliases
  - `:root` with `--font-display|sans|deva`, spacing, radius, layout, motion
  - Aliases like `"{summit}"` become `var(--summit)`; a missing alias target fails the script.
- `src/styles/tokens.css` is **gitignored** (decision: `tokens.json` is the single source of truth). It is generated on `prepare` (every `npm install`) and before `storybook`, `build-storybook`, `test` and `build`. `npm run tokens:watch` rebuilds on changes in `tokens/` or `scripts/`.
- `.storybook/preview.tsx` imports `tokens.css`.

### Step 3: theme switcher (PR #2, merged)
- `globalTypes.theme` toolbar (Light/Dark, sun/moon icons, `dynamicTitle`), `initialGlobals: { theme: 'light' }`.
- `withTheme` decorator typed with `Decorator`, sets `document.documentElement.dataset.theme`.
- `.storybook/preview-head.html` loads Teko 600, Plus Jakarta Sans 400/500/600/700, Mukta 400/600.
- Verified: build passes, story indexed, toggling the global flips `--bg` and `color-scheme`.
- Leftovers tidied in step 4: description "Colour theme", copied docs comments removed, trailing newline. `.editorconfig` now has `root = true` and a `[*]` section (a property outside a section is ignored).

### Step 4: Button (branch `step-4-button`)
- `src/components/Button/`: `Button.tsx`, `Button.module.css`, `Button.stories.tsx`, `index.ts`.
- Props: `text`, `variant` (primary | secondary | summit | ghost), `size` (s | m | l, min height 36 / 44 / 56 px), `icon` (decorative, `aria-hidden`), `fullWidth`, `href` (renders `<a>`, otherwise `<button type="button">`), `disabled`, `onClick`. JSDoc on every prop.
- A disabled link drops its `href` and `onClick` and gets `role="link"` + `aria-disabled="true"` (an `<a>` without `href` has no role). A `forced-colors` rule gives it `GrayText`, which a real disabled `<button>` gets for free.
- Styles use only tokens: `button` type style (Jakarta 700, 16/20), `radius-s`, 1 px transparent border on every variant so sizes match, 2 px `--focus` ring with 2 px offset, `duration-fast` + `ease-out`. Summit hover uses the new `summit-hover` token (8:1 with `on-summit`). Secondary hover darkens the border to `ink-muted`, because `line-strong` on `bg-raised` is only 2.9:1 in light. Disabled uses `bg-subtle` + `ink-muted`.
- Stories: Primary, Secondary, Summit, Ghost, Sizes, AsLink, Disabled, DisabledLink, WithIcon (the a11y addon only checks what a story renders). Shared `args` (label, `onClick: fn()`) on `meta`; `inline-radio` controls for `variant` and `size`.
- Global `tags: ['autodocs']` and `parameters.layout: 'centered'` in `preview.tsx`. `TestBtn` deleted.

Lessons so far:
- A CSF file needs at least one **named export** (a story); only a default export gives "check your stories field".
- `globalTypes`, `initialGlobals` and `decorators` are top-level keys of the preview object, not inside `parameters`.
- `preview-head.html` must be `.html` and contain only head tags.
- Layout around stories belongs in `parameters.layout`, not in a decorator wrapper.
- CSS Modules rename classes at build time, so `className="button"` matches nothing. Always go through `styles[...]`; a missing key gives `undefined` in the class list.
- `.button:hover` (two parts) beats `.button--summit` (one part). Give each variant its own hover rule, and put the disabled rules last so they win over hover.
- React writes `data-foo={false}` as `data-foo="false"`, so an attribute selector still matches. Pass `undefined` to leave it out.
- `min-height` counts the border and padding only with `box-sizing: border-box`.
- `fn()` from `storybook/test` on `meta.args` logs every click in the Actions panel and can be asserted in `play` functions later. Never use `alert()` in a story.

## Next steps

### Step 5: Foundations docs
Two parts. Part A turns the type styles and focus ring into CSS; Part B documents all the tokens in MDX pages.

**Part A: type and focus tokens in CSS**
- `build-tokens.mjs` emits variables for every type style in `type.groups`, in `:root`: `--text-<name>-size`, `--text-<name>-line`, `--text-<name>-weight`, and `--text-<name>-tracking` only when the style has `letterSpacing`.
- It also emits one class per style, `.pd-text-<name>`, built from those variables (not from repeated raw values). Family is the style's own `family` if set, else the group's, always as `var(--font-<family>)`.
- Uppercase comes from the data, not a list of names in the script: add `"textTransform": "uppercase"` in `tokens.json` to the styles whose usage says ALL CAPS (`display`, `h1`, `h2`, `h3`, `label`, `video-title`, `video-label`). Not `deva-title`: Devanagari has no case.
- Why variables as well as classes: one media query can resize a style everywhere (the 96 px `display` won't fit a phone), a component can take one property without the rest (Stat in step 7), and canvas/video code can read them with `getComputedStyle`.
- Add `focus-width` (2px) and `focus-offset` (2px) to `tokens.json` as theme-independent tokens, next to `radius`, with the list shape `{ name, value, usage }`. Emit them in `:root`.
- Button: replace the four font lines with `composes: pd-text-button from global;` and use `var(--focus-width)` / `var(--focus-offset)` in `:focus-visible`. It must look the same as before.
- Optional tidy-up in Button: size classes set local custom properties (`--button-height`, `--button-pad`) and `.button` uses them.
- Keep local, not tokens: Button's min heights (36 / 44 / 56) and the 1 px border. Promote the heights only if another control (an Input) ever needs them.
- Check: `npm run tokens`, then look for the variables and the 19 classes in `tokens.css`.

**Part B: MDX pages**
- `src/docs/Introduction.mdx` (`<Meta title="Introduction" />`): what Padaaw is, the tokens-only rule, the theme toolbar, a pointer to `docs/BRAND.md`. Short.
- `src/docs/Colours.mdx` with a `ColourTable` block: per colour token the name, a light and a dark swatch, the hex values and `usage`. Paint swatches with `background: var(--<name>)` inside `<div data-theme="light">` and `<div data-theme="dark">` wrappers, so the page proves the CSS pipeline, aliases included.
- `src/docs/Typography.mdx` with a `TypeSpecimen` block: a heading per group; per style the `sample` set with its `pd-text-<name>` class, its size, line height, weight and the variable names, plus `usage`.
- `src/docs/Spacing.mdx` ("Spacing and shape"): a bar per `--space-*`, a box per radius, a card per shadow (in both theme wrappers, since shadows are themed).
- Doc blocks live in `src/docs/blocks/`, read `tokens.json` directly (Vite imports JSON), and are wrapped in `<Unstyled>` so the docs page typography doesn't restyle them.
- Titles: `Foundations/Colours`, `Foundations/Typography`, `Foundations/Spacing and shape`. Sidebar order with `parameters.options.storySort` in `preview.tsx`: Introduction, Foundations, Components.
- GitHub-style tables in MDX: `npm i -D remark-gfm`, then in `main.ts` replace the `@storybook/addon-docs` addon string with `{ name, options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } } }`.
- Add `"resolveJsonModule": true` to `tsconfig.app.json`; TypeScript then types the JSON for you, so no separate `tokens.ts` for now.
- Concepts: MDX docs-only pages, `<Meta>`, custom doc blocks, `<Unstyled>`, scoped theming with `data-theme`, `storySort`, remark plugins, CSS Modules `composes`.

Gotchas:
- The `withTheme` decorator only runs when a story renders, so the theme toolbar does nothing on a docs-only page. The `data-theme` wrappers get around that.
- Order of work: Part A and the Button refactor (commit), then Introduction + `remark-gfm` + `storySort`, then Colours, Typography, Spacing.

Later, not in this step: branding the Storybook UI with `storybook/theming` `create()` (`manager.ts` + `parameters.docs.theme`).

### Step 6: Logo
- `src/components/Logo/` with variants `mark | lockup | app-icon`, tones `ink | inverse | overlay | brand`, `accent` (amber dot), `size`, `title` (empty = decorative).
- The route is a real cut-out: an SVG `<mask>` with a unique id per instance (`useId`). Under 24 px switch to a simplified favicon drawing.
- Keep the geometry in one JSON file and generate `public/brand/*.svg` from it with a script, so files and component never drift. The wordmark needs outlined glyphs from Plus Jakarta Sans ExtraBold (fontTools can export them).
- Mark geometry (120 x 120 grid): mountain `M12 96 L 42 46 L 58 66 L 76 30 L 108 96 Z` (fill + 10 px round-join stroke), route `M30 100 C 44 92, 44 78, 58 72 C 70 66, 70 48, 76 36` (7 px), summit circle at 76,30 r 7 with a 3.5 px gap.

### Step 7: Tag, Stat, TrekCard
- Tag: tones neutral | summit | success | danger | overlay; `label` type style; sharp corners.
- Stat: label + value + unit, figures in Teko (`stat`, `stat-sm`); sizes compact | web | video; Indian digit grouping (`toLocaleString('en-IN')`).
- TrekCard: photo (4:3), difficulty Tag (word + colour, never colour alone), title (Teko caps), region, three Stats; optional `href` as a stretched link.

### Step 8: video and social
- `src/formats.ts` with the canvases and safe zones from `docs/BRAND.md`.
- LowerThird: amber eyebrow with a summit dot, place name, one line of figures, on `overlay-scrim`, sized for 1080 px canvases, enters with `duration-slow`.
- SocialPost: real pixel size per format, photo full bleed, white lockup top left, optional partner logo top right, bottom panel; `scale` prop for previews; `showSafeZone` guide.
- Stories use `parameters.layout: 'fullscreen'` and scaled frames.

### Step 9: testing
- Interaction tests with `play` functions (click Button, check the action fired).
- Run stories as browser tests with `addon-vitest` (already configured in `vite.config.ts`; needs `npx playwright install chromium`). Add a `test` script.
- Switch `parameters.a11y.test` from `'todo'` to `'error'`.
- Optional: a contrast check script for the token pairs (fails if any pair drops below AA).

### Step 10: library build
- Vite library mode (ES module, externals react/react-dom), type declarations, `package.json` `exports` for the components and `tokens.css`; replace the current `build` script (`tsc -b && vite build` is the app build).
- README: install, fonts link, usage, scripts.

### After the build (Claude)
- Fill the Padaaw design system in Claude (already created, empty) from the repo: tokens.json, README brand book, logo files, component previews.

### Optional extras
- Indiahikes white-label theme: another entry in `color.themes` overriding a few tokens, plus a toolbar item. No component changes.
- Visual regression with Chromatic (addon already installed).
- Publish Storybook to GitHub Pages.

## Gotchas
- TypeScript 7: Storybook's default docgen does not need the TS API, but if autodocs prop tables ever come up empty, check this first.
- `src/styles/tokens.css` is generated; if Storybook shows unstyled stories after a fresh clone, run `npm run tokens`.
- `npm run build` is still the Vite app build; it gets replaced by a library build in step 10.
