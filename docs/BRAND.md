# Padaaw brand decisions

Decided on 29 Nov 2026. `tokens/tokens.json` and `tokens/motion.json` encode all of this; change those files, not this one, when a value changes, then update this summary.

## Identity
- **Name:** Padaaw (पड़ाव: a camp, a halt on a journey). Trek GPX + photos become a film where every photo sits where it was taken.
- **Logo:** "Solid glyph": a solid black mountain with a white route cut through it up to a summit dot. Wordmark: lowercase "padaaw" in Plus Jakarta Sans ExtraBold (800), tracking about -0.045em.
- **Feel:** adventurous and bold.
- **Voice:** short and punchy. "4 days. 20 km. One summit." Few words, confident, real numbers only. Sentence case in UI; titles in ALL CAPS (Teko).

## Colour
- Black and white first. **Light theme first**, dark theme as an option.
- **Summit amber `#FFB000`**: the signature (summit dot, route line, highlights). Fill only, never text on light grounds (1.8:1). Text version: `summit-ink` (#8A5A00 light, #FFC23D dark).
- **Glacier blue** as the bold second colour: #1D4E89 (light), #6FA3E0 (dark). Links, info, focus, variety in posts.
- In dark theme amber and glacier are close in lightness (1.4:1): never the only difference between two things (chart series, states).
- Photos and video: `overlay-scrim` panel + `overlay-ink` text, same in both themes.
- All text pairs pass WCAG AA in both themes (checked 29 Nov 2026).

## Type (all Google Fonts, Open Font License)
- **Teko 600**: titles and all figures (distance, altitude, live counters), ALL CAPS. Also covers Devanagari titles.
- **Plus Jakarta Sans** 400/500/600/700: body, buttons, UI.
- **Mukta** 400/600: Hindi and Marathi body text.
- Smallest text on a 1080 px video canvas: 28 px.

## Shape and motion
- **Sharp corners:** 0 for cards, images, video panels; 2 px buttons, inputs, tags; 4 px maximum. Only the app icon is rounded (22.5%).
- **Snappy motion:** 100 / 180 / 320 ms, route draw 1000 ms, hard ease-out `cubic-bezier(0.2, 0.9, 0.1, 1)`.

## Channels (all in v1)
Instagram Reels (9:16), YouTube (16:9), the website (padaaw.com), operator co-branded posts and videos (Indiahikes first).

## Social canvases and safe zones (house rules, px: top, right, bottom, left)
| Format | Canvas | Safe zone |
| --- | --- | --- |
| Reel / Short / Story | 1080 x 1920 | 220, 160, 420, 64 |
| Feed portrait | 1080 x 1350 | 64 all sides |
| Square | 1080 x 1080 | 64 all sides |
| YouTube | 1920 x 1080 | 96 all sides |
| Link preview (OG) | 1200 x 630 | 48 all sides |
