# Padaaw design system

Tokens, React components and Storybook for Padaaw (trek GPS + photos into films). Aniket is building it **by hand to learn Storybook**.

## Working agreement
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
- Every text and border colour pair must pass WCAG AA in both themes.
- Update `docs/PROGRESS.md` at the end of each step.
- Writing style for docs and copy: natural, plain English; no em dashes.
