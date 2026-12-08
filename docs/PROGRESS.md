# Progress and next steps

Last updated: 7 Dec 2026.

Goal: build the Padaaw design system (tokens, React components, Storybook) **by hand, to learn Storybook properly**. Aniket writes the code; Claude explains each concept, gives a short spec, then reviews. See `CLAUDE.md` for the working agreement and `docs/BRAND.md` for the brand decisions.

Workflow per step: new branch `step-N-<name>` from `main` → build → push → Claude opens a PR and reviews → merge.

## Status: learning paused (7 Dec 2026)
The design system was needed for other work, so the learning paused after step 4.
- **Steps 1 to 4:** written by Aniket, reviewed by Claude.
- **Steps 5 to 10:** written by Claude on branch `finish-implementation`, one commit per step, so each step can be read on its own (`git show <commit>`).

Everything in the original plan is built, apart from the "after the build" and optional items listed under [What is left](#what-is-left). To pick the learning back up, start at [Learning plan](#learning-plan-resume-here).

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

### Step 4: Button (PR #3, merged)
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

### Step 5: type and focus tokens, Foundations docs (Claude)
- `build-tokens.mjs` also emits `--text-<style>-size|line|weight|tracking` and a `.pd-text-<style>` class per type style, built from those variables. The family is the style's own, else the group's. Uppercase comes from `"textTransform": "uppercase"` in `tokens.json` (display, h1 to h3, label, video-title, video-label).
- New `focus` group in `tokens.json`: `focus-width`, `focus-offset` (2px each). Button uses them, and `composes: pd-text-button from global`.
- `src/tokens/index.ts`: typed tokens for JS (`resolveToken`, `aliasOf`, `typeStyle`, `typeStyles`), used by the doc blocks and exported by the library. `resolveJsonModule` is on.
- MDX in `src/docs/`: Introduction, Foundations/Colours, Typography, Spacing and shape (with focus and motion). Doc blocks in `src/docs/blocks/` read the tokens, render inside `<Unstyled>` and use `data-theme` wrappers to show both themes side by side.
- `remark-gfm` for Markdown tables; `storySort`: Introduction, Foundations, Brand, Components, Video and social.

### Step 6: Logo (Claude)
- `brand/logo.json`: mark geometry (120 grid), the small favicon drawing (no route, bigger dot and gap, used under 24 px), lockup and app icon layout.
- `brand/wordmark.json`: "padaaw" outlined from Plus Jakarta Sans ExtraBold by `scripts/outline-wordmark.py` (fontTools + HarfBuzz for kerning, -0.045em tracking). One-off; the font is not in the repo; the script's docstring says how to rerun it.
- `npm run brand` (`scripts/build-brand.mjs`) writes `public/brand/*.svg`: mark, mark white, mark mono, lockup, lockup white, app icon, favicon. These are committed.
- `Logo` component: `variant` mark | lockup | app-icon, `tone` ink | inverse | overlay | brand, `accent`, `size`, `title` ("" = decorative). Unique mask id per instance from `useId`.
- Stories under Brand/Logo, plus a Brand/Logo files page with download links (`staticDirs` serves `public/`).

### Step 7: Tag, Stat, TrekCard (Claude)
- Tag: neutral | summit | success | danger | overlay. success and danger are outlines (coloured text and border on `bg`), because white text on those fills fails AA in dark (2.2:1).
- Stat: compact | web | video (`stat-sm`, `stat`, `video-stat`), unit at 0.6em in caps, `formatFigure` for Indian grouping. A one-item `<dl>`. The label colour is a custom property (`--stat-label-colour`) so a parent can set it.
- TrekCard: 4:3 photo, grade as word + colour (5 grades), title in `h3` by default (`headingLevel`), region, up to three compact Stats in a list. `href` makes a stretched link: one tab stop, the title is the name, the focus ring is drawn around the card.

### Step 8: video and social (Claude)
- `src/video/formats.ts`: the five canvases and safe zones, `safeArea()`, `typeScale()` (type tokens are for 1080 px; the OG card is 0.58).
- LowerThird: amber eyebrow with a summit dot, place (`video-subtitle`), figures (`video-body`) on `overlay-scrim`. CSS entrance with `duration-slow`; `animate={false}` for frame-driven renderers; reduced motion only fades.
- SocialPost: real pixel size, full-bleed photo, white lockup top left, optional partner logo top right, bottom panel laid out in 1080 space and scaled by `typeScale`. `scale` for previews, `showSafeZone` to see the safe zone. Video stats are half the title size in posts, by overriding `--text-video-stat-size` locally.
- `useFitText` shrinks a one-word title that is too wide (KEDARKANTHA at 180 px doesn't fit 9:16).
- Video and social/Formats docs page.

### Step 9: testing (Claude)
- `a11y.test: 'error'`. Every story is a Vitest browser test with axe (light theme). Checked by a temporary story with a nameless button: it failed as it should.
- `play` functions: Button click, keyboard, disabled button and link, link role; TrekCard link and heading; Stat grouping; Logo name and decorative; SocialPost title fits.
- `npm run contrast` (`scripts/check-contrast.mjs`): 25 text and border pairs in both themes. Translucent scrims are composited over white, the worst case.
- `npm run check`: contrast, lint, typecheck, tests. `.github/workflows/ci.yml` runs check, build and build-storybook on PRs.

### Step 10: library build (Claude)
- `vite.lib.config.ts` (apart from `vite.config.ts`, which Storybook and Vitest read) builds `dist/index.js` (ESM, React external) and `dist/styles.css` from `src/lib-entry.ts`. That file imports `tokens.css` and re-exports `src/index.ts`, the public API.
- `tsconfig.lib.json` writes declarations to `dist/types` from `src/index.ts`, which has no CSS import (TypeScript 7 rejects CSS side-effect imports in a consumer's `.d.ts`).
- `package.json`: version 0.1.0, `exports` (JS, `styles.css`, `tokens.css`, `fonts.css`, the token JSON files, `brand/*.svg`), React 19 as a peer dependency, `prepare` builds, so `npm i github:anikets/padaaw-design-system` works.
- Checked in a scratch app installed from git: TypeScript with `skipLibCheck: false`, server rendering, token helpers, and every class name in the JS exists in `styles.css`.
- README rewritten: install, use, tokens in CSS and JS, video, scripts.

Lessons from steps 5 to 10 (worth reading before resuming):
- `composes` only works in a rule with a single class selector (`.table th` can't compose); spell the properties out there.
- A `data-theme` attribute works on any element, because CSS variables are inherited. That is how the docs show light and dark side by side.
- A custom property set on a parent overrides `:root` for everything inside it. SocialPost uses this to shrink `--text-video-stat-size` locally.
- Storybook reads `vite.config.ts`, so library mode goes in its own config file.
- Declarations keep side-effect imports. Keep CSS imports out of the file types are generated from.
- `userEvent.click` refuses disabled elements; use `fireEvent` to prove that nothing happens.
- Prove a test can fail before trusting it passes (the nameless-button probe, the wrong-grouping probe).

## The Padaaw design system in Claude
Filled on 8 Dec 2026 from `main@7fe5ef8`: https://claude.ai/artifact/Fe4saE2RsTZ8AuYi5aN1Ct (private to Aniket until shared). Claude reads it before designing anything for Padaaw.
- **What it holds:** `tokens.json` (copied, with a `meta` block saying which commit it came from), a brand book (`design-system/README.md`), the 7 logo SVGs as uploads in a Logos group, and the 7 components with guidelines and live previews, from a React bundle on `window.Padaaw`.
- **How it's built:** `npm run claude-ds` writes every file to `build/claude-design-system/project/` (gitignored). `vite.claude.config.ts` bundles `src/index.ts` as one IIFE script that reads React 18 from `window` (`scripts/claude/jsx-runtime.js` stands in for `react/jsx-runtime`). `scripts/build-claude-ds.mjs` adds the tokens, docs, previews, `index.d.ts`, and a `bundle.css` holding what the page doesn't generate from `tokens.json`: the font import, motion and `--text-*` variables, `.pd-text-*` classes, and the component styles.
- **Hand-written sources:** `design-system/README.md` (the motion and format tables are filled in from code), `design-system/components/<Name>/README.md` and `preview.html`, `design-system/components/Cover/preview.html`, `design-system/assets/Logos/README.md`.
- **Syncing again** after a change: run `npm run claude-ds`, then ask Claude to "re-sync the Padaaw design system in Claude from build/claude-design-system". Claude reads the artifact's index (`project/design-system.json`) right before, publishes only the changed files, and keeps any edits made on the page. New or changed logo files must be uploaded again, and their upload ids recorded in the index.
- **Copies to keep in step:** a new component needs a guideline and preview under `design-system/components/` and an entry in `COMPONENTS` in `scripts/build-claude-ds.mjs`. A change to `docs/BRAND.md` usually needs the same change in `design-system/README.md`.

## What is left
Planned but not done:
- **Optional extras:** Indiahikes white-label theme (another entry in `color.themes`, plus a toolbar item); visual regression with Chromatic (addon installed); Storybook on GitHub Pages; branding the Storybook UI with `storybook/theming`.

Gaps and follow-ups found while building:
- **Responsive type:** the variables exist, but no media query shrinks `display` and `h1` on phones yet.
- **Component API:** Button and Tag take `text`, not `children`. No component forwards `ref`, `aria-*` or other HTML props (so no `type="submit"`, no `aria-expanded`). Decide before anything depends on it.
- **Logo:** `scripts/build-brand.mjs` and `Logo.tsx` draw the same shapes from the same JSON, but in two places. A test that compares their output would catch drift. The favicon drawing and the lockup proportions were judged by eye; a designer should review them. No PNG exports yet (app stores want a 1024 px PNG).
- **Video:** no export pipeline (for example Remotion, or Playwright screenshots to PNG). LowerThird's entrance is CSS, not frame-driven. Fonts come from Google Fonts at runtime; offline rendering will need self-hosted fonts.
- **Testing:** axe runs on the light theme only; dark is covered by `npm run contrast` for token pairs, not by axe on rendered stories.
- **Install:** `prepare` builds the library on every `npm install`, which is slower. npm may warn about the git dependency's `prepare` script (`allowScripts`); see the README. Use git tags (`#v0.1.0`) so the other project pins a version.

## Learning plan (resume here)
Go back to the working agreement: Aniket writes, Claude explains and reviews. For steps 5 to 10, the code exists, so each exercise is "read it, explain it back, then change or extend it". Ask Claude to quiz you on the "Concepts" before each exercise. Use a branch per exercise, as before.

1. **Read the build pipeline (half a day).** Read `scripts/build-tokens.mjs` and the generated `tokens.css`. Exercise: add a media query (in the script, or a small `responsive.css`) that shrinks `--text-display-size` and `--text-h1-size` below `--bp-md`. Concepts: custom property inheritance, `composes`, why variables and classes.
2. **MDX and doc blocks.** Read `src/docs/` and `src/docs/blocks/`. Exercise: add a "Do and don't" section to Colours.mdx with two live examples, and a `ContrastTable` block that shows the pairs from `check-contrast.mjs`. Concepts: `<Meta>`, `<Unstyled>`, `<Canvas of={...}>`, `storySort`, remark plugins.
3. **SVG and the Logo.** Read `brand/logo.json`, `build-brand.mjs` and `Logo.tsx`. Exercise: write a test that renders `Logo` with `renderToStaticMarkup` and compares its shapes with the generated `padaaw-mark.svg`, so the two can't drift. Concepts: SVG masks, `useId`, viewBox maths, generated files.
4. **A component from scratch, alone.** Build `Callout` (an info panel on `glacier-tint`, with `info | success | danger` tones) or a text `Input` with label, hint and error. Full workflow: spec, component, stories, `play` tests, a11y. Claude reviews only. Concepts: everything from step 4, plus forms and `aria-describedby` for the Input.
5. **Component API.** Refactor Button to forward `ref` and the rest of the HTML props (`React.ComponentPropsWithRef<'button'>`), and decide `text` vs `children`. Concepts: prop spreading, discriminated unions (button vs link props), breaking changes.
6. **Motion.** Build `RouteLine`: an SVG path that draws itself with `duration-route` and `ease-in-out` (stroke-dasharray), with a `progress` prop for video renderers. Concepts: SVG animation, reduced motion, frame-driven vs time-driven.
7. **Testing deeper.** Add `play` tests for Tag, LowerThird and the Logo sizes. Run axe in the dark theme (a story-level `globals: { theme: 'dark' }`). Set up Chromatic for visual regression. Concepts: `play`, globals per story, visual testing.
8. **Ship.** Tag `v0.1.0`, publish Storybook to GitHub Pages from CI, and use a version in the other project. Concepts: semver, `exports`, CI deploys.

## Gotchas
- TypeScript 7: Storybook's default docgen does not need the TS API. Autodocs prop tables were checked in step 10 and work, JSDoc included. If they ever come up empty, check this first.
- `src/styles/tokens.css` is generated; if Storybook shows unstyled stories after a fresh clone, run `npm run tokens`.
- `npm run build` is the library build (`vite.lib.config.ts`), not an app build. There is no app; Storybook is the dev environment.
- `public/brand/*.svg` are generated but committed. After changing `brand/logo.json`, run `npm run brand` and commit the SVGs.
- Tests need Chromium for Playwright once per machine: `npx playwright install chromium`.
