Padaaw (पड़ाव: a camp, a halt on a journey) turns a trek's GPS route and photos into a film where every photo sits where it was taken. The brand is adventurous and bold: black and white first, one amber signature, Teko titles in ALL CAPS, sharp corners, real numbers.

## Voice and content

- Write short and punchy. Few words, confident, no hype: "4 days. 20 km. One summit."
- Use real numbers only. Never invent a distance, an altitude or a count. Put the unit after the figure: "3,810 m", "20 km".
- Group digits the Indian way: 1,23,456, not 123,456 (`formatFigure` does this).
- Use sentence case in UI copy and on buttons ("Make my trek film"). Titles, eyebrows, tags and stat labels are ALL CAPS, set by their type style, not typed in capitals.
- Speak to the trekker as "you". Name the place: "Kedarkantha", "Tungnath to Chopta", not "the trek".
- Hindi and Marathi are first-class: set Devanagari in `deva-title` and `deva-body`.
- No emoji in UI or video.

## Colour

Light theme first; dark is an option. Set `data-theme="dark"` on any element to switch everything inside it.

- Ground: `bg` for pages and most posts, `bg-subtle` for bands, inputs and quiet panels, `bg-raised` for hover, pressed, chips and image placeholders.
- Text: `ink` for primary text, `ink-muted` for secondary text, metadata and captions. Both pass AA on `bg`, `bg-subtle` and `bg-raised` in both themes.
- Lines: `line` for decorative dividers and card outlines only; `line-strong` for control borders (inputs, secondary buttons), which need 3:1.
- `summit` (#ffb000) is the signature: the summit dot, the route line, highlights, the one call to action on a screen. It is a fill, never text on light grounds (1.8:1). Put `on-summit` text on it. When amber must be text, use `summit-ink`. `summit-hover` is only the hover fill of summit buttons.
- `glacier` is the bold second colour: links, info, focus, variety in posts. `glacier-tint` for info panels (both `ink` and `glacier` text pass on it); `on-glacier` for text on a glacier fill.
- `route` is the GPS line on video and maps (an alias of `summit`). On light map tiles give it a 2 px `ink` casing.
- `focus` is the keyboard focus ring: `focus-width` solid, `focus-offset` away from the control, on every interactive element.
- `success` and `danger` are for states and trek grades, always with a word or icon, never colour alone.
- `brand-ink` is the logo black that never flips: app icon, merch, print.
- On photos and video, put `overlay-ink` text on an `overlay-scrim` panel. Both are the same in both themes.
- In dark theme `summit` and `glacier` are close in lightness (1.4:1). Never let them be the only difference between two things, such as two chart series or two states.
- Never use raw hex values in a design: use the tokens.

## Type

Three Google Fonts, all under the Open Font License: Teko 600 for titles and every figure, Plus Jakarta Sans 400 to 700 for text and UI, Mukta 400 and 600 for Devanagari text. Load them with:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mukta:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Teko:wght@600&display=swap">
```

- `display`, `h1`, `h2`, `h3`, `label` and `video-title`, `video-label` are ALL CAPS: add `text-transform: uppercase` when you use them. The page's type specimens don't show the caps; the components' `.pd-text-*` classes do.
- One `display` per page, for the hero. `h1` is the page title, `h2` sections, `h3` card titles.
- `body` is the default running text; `body-lg` for intros; `body-sm` for dense UI and footnotes; `caption` under images.
- `button` for buttons and links that act like buttons, in sentence case.
- `label` for eyebrows, stat labels and tags.
- Figures are always Teko: `stat` on pages, `stat-sm` in cards and tables, `video-stat` on video. The unit sits in the same style, smaller.
- On a 1080 px video canvas the smallest text is `video-label` at 28 px.
- Devanagari needs more line height than Latin caps: use `deva-title` (Teko) and `deva-body` (Mukta), never the Latin styles.

## Spacing, shape and elevation

- Spacing is a 4 px scale, `space-1` (4 px) to `space-9` (96 px). Use `space-5` for card padding and grid gutters, `space-7` for section padding on mobile, `space-8` on desktop and as the safe margin on 1080 px posts.
- Corners are sharp by design. `radius-0` for cards, images, panels and video lower thirds; `radius-s` (2 px) for buttons, inputs and tags; `radius-m` (4 px) is the most anything may round. Only the app icon and avatar tiles use `radius-icon` (22.5%).
- Shadows are rare: `shadow-1` for resting cards, `shadow-2` for hovered cards and menus, `shadow-video` for panels floating on video.
- Content is at most `layout-max` (1200 px) wide, with `layout-gutter` side padding on mobile. Breakpoints: `bp-sm` 640 px, `bp-md` 960 px, `bp-lg` 1280 px.

## Motion

Snappy, not floaty: things land fast and stop hard, like a poster cut. These are CSS variables in `components/bundle.css`. Respect `prefers-reduced-motion` and turn entrances off under it.

<!-- generated:motion -->

## Logo

The logo is the "solid glyph": a solid mountain with a route cut out of it, climbing to an amber summit dot. The wordmark is lowercase "padaaw" in Plus Jakarta Sans ExtraBold. The files are in the Logos group; never redraw, recolour or stretch them.

- Use the lockup (mark and wordmark) as the main logo, and the mark alone where space is tight or the name is already on screen.
- The summit dot is `summit` amber. Drop it to one colour (the mono file) only when a single ink is all you have.
- On photos and video, use the white files (`overlay-ink`).
- Below 24 px the mark switches to a simpler drawing without the route; the favicon is that drawing.
- In React, use the `Logo` component: it draws the same shapes and follows the theme.

## Photos, video and social

- Photos are full-bleed, with `radius-0`. Text on a photo always sits on an `overlay-scrim` panel.
- Keep text and logos inside the safe zone: platforms cover the rest with captions, buttons and progress bars.
- Type sizes are set for a 1080 px wide canvas. On other widths, scale them with `typeScale(format)`.
- Video titles are `video-title`, two lines at most; captions are `video-body`, two lines at most.
- A lower third is a `LowerThird`; a still post is a `SocialPost`, rendered at its real pixel size for export.
- Co-branded posts (operators, Indiahikes first) put the partner logo top right, as tall as the Padaaw lockup.

<!-- generated:formats -->

## Using the components

The components are React and live on `window.Padaaw` (`components/bundle.js`), with their styles in `components/bundle.css`. Each has guidelines and props under `components/<Name>/README.md`. In a codebase, install the package instead: `npm i github:anikets/padaaw-design-system`, then import `padaaw-design-system/fonts.css` and `padaaw-design-system/styles.css` once at the root of the app.

## Not synced

- Motion has no token family here, so the durations and easings are the table above and variables in `bundle.css`, not tokens on the page.
- The fonts are Google Fonts, named in the type families. There are no font files to upload.
- The type styles' ALL CAPS (`textTransform` in the source) isn't drawn by the page's type specimens.
