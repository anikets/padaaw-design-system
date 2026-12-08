# Padaaw design system

Tokens, React components and Storybook for Padaaw (trek GPS + photos into films). Aniket is building it **by hand to learn Storybook**.

## Working agreement
- Learning paused on 7 Dec 2026: at Aniket's request Claude finished steps 5 to 10 so the system could be used in other work. When he resumes, follow "Learning plan (resume here)" in `docs/PROGRESS.md`, and the agreement below applies again.
- Aniket writes the code. Claude explains the concept, gives a short spec for the step, then reviews what he wrote. Only write or change code when he asks for it explicitly.
- One branch per step (`step-N-<name>`), then a PR. Review against the step's spec in `docs/PROGRESS.md`.
- In reviews, explain the why, point to exact lines, and say what is blocking versus a nit.

## Read first
- `docs/PROGRESS.md`: what is done, the current step, the next steps with specs, gotchas.
- `docs/BRAND.md`: brand decisions (colours, type, shape, motion, voice, social formats).

## Rules
- `tokens/tokens.json` is the single source of truth. Components use `var(--...)` only, never raw hex values or font names.
- `src/styles/tokens.css` is generated (`npm run tokens`) and gitignored. Never edit it.
- Keep the list shape `{ name, value, usage }` in `tokens.json` so it can be copied into the Padaaw design system in Claude.
- Every text and border colour pair must pass WCAG AA in both themes. `npm run contrast` checks the pairs; add a pair there when a component uses a new one.
- `public/brand/*.svg` are generated from `brand/*.json` by `npm run brand`, but committed. Never edit them by hand.
- Run `npm run check` (contrast, lint, typecheck, story tests with axe) before a PR.
- The Padaaw design system in Claude is a copy built by `npm run claude-ds` (see `docs/PROGRESS.md`). After a merged change to tokens, components, logos or `docs/BRAND.md`, offer to re-sync it, and keep `design-system/` in step.
- Update `docs/PROGRESS.md` at the end of each step.
- Writing style for docs and copy: natural, plain English; no em dashes.
