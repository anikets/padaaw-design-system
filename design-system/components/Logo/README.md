The Padaaw logo drawn in SVG from the brand drawing, with colours from the tokens, so it follows the theme.

## When to use
- Anywhere in a React page or video frame. For a file (email, slides, print), use the Logos assets instead.
- `lockup` as the main logo; `mark` where space is tight or the name is already visible; `app-icon` for avatar-like tiles.

## The consumer provides
- `size`: height in px. Below 24 px the mark switches to the simplified favicon drawing.
- `tone` for the ground: `ink` follows the theme, `inverse` on an `ink` fill, `overlay` (white) on photos and video, `brand` for the black that never flips.
- `title`: the accessible name, "Padaaw" by default. Pass `''` when a visible name sits next to it, so it is hidden from screen readers.

## Props
| Prop | Type | Default |
| --- | --- | --- |
| `variant` | `mark` `lockup` `app-icon` | `mark` |
| `tone` | `ink` `inverse` `overlay` `brand` | `ink` |
| `accent` | boolean | true (amber summit dot) |
| `size` | number | 32 |
| `title` | string | `Padaaw` |
| `className` | string | |

## Do and don't
- Do keep the summit dot amber unless only one ink is available (`accent={false}`).
- Don't recolour the mark with other tokens, add effects or set it on a busy photo without `overlay-scrim` or a dark area behind it.
- `app-icon` ignores `tone`: it is always a `brand-ink` tile with a white mark.
