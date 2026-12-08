A still social post at its real pixel size: full-bleed photo, white lockup, optional partner logo and a bottom panel with title and figures.

## When to use
- Instagram, YouTube and link previews: one component for every format in `formats` (reel, feed-portrait, square, youtube, og).
- Exporting: render at `scale={1}` and screenshot the frame. Use a smaller `scale` only to preview.

## The consumer provides
- `format` and `title` (Teko ALL CAPS, two lines at most; a single long word shrinks to fit).
- `imageSrc` (a real trek photo), and optionally `eyebrow`, `subtitle` and up to three `stats`.
- `partnerLogo` for co-branded posts: an `<img>` or SVG, sized to the lockup's height, top right.
- `showSafeZone` while designing, never for export.

## Props
| Prop | Type | Default |
| --- | --- | --- |
| `format` | `reel` `feed-portrait` `square` `youtube` `og` | |
| `title` | string | |
| `imageSrc`, `imageAlt` | string | |
| `eyebrow`, `subtitle` | string | |
| `stats` | TrekStat[] | `[]` |
| `partnerLogo` | ReactNode | |
| `scale` | number | 1 |
| `showSafeZone` | boolean | false |
| `className` | string | |

## Do and don't
- Do keep every word and logo inside the safe zone; the component places them there for you.
- Don't add text on the photo outside the panel, or swap the white lockup for a dark one.
