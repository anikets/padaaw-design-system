A caption panel for video frames, sized for a 1080 px canvas: amber eyebrow, place name and one line of figures.

## When to use
- Naming a stop on the route in a trek film: a campsite, a pass, the summit.
- Inside the format's safe zone (64 px from the edges on most formats), at the bottom left.

## The consumer provides
- `place` ("Juda ka Talab"), and optionally `eyebrow` ("Day 3 · Campsite") and `figures` (["2,750 m", "4 km from the start"], joined with " · ").
- `animate`: the entrance plays on mount (`duration-slow`, `ease-out`). Pass `false` when a renderer drives the timing frame by frame, and set your own `style`.
- The frame: a 1080 px wide canvas with the photo or video behind. For other widths, scale with `typeScale(format)`.

## Props
| Prop | Type | Default |
| --- | --- | --- |
| `place` | string | |
| `eyebrow` | string | |
| `figures` | string[] | `[]` |
| `animate` | boolean | true |
| `className`, `style` | | |

## Do and don't
- Do keep it on `overlay-scrim` with `overlay-ink` text; it is the same in both themes.
- Don't use more than one lower third at a time, or more than one line of figures.
