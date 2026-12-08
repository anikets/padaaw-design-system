A short, non-interactive label for a grade, a state or a day, set in ALL CAPS.

## When to use
- `neutral` for facts ("Day 2"), `summit` for highlights ("Summit day").
- `success` and `danger` for states and trek grades. They are outlines, and the word always carries the meaning: never rely on the colour.
- `overlay` on photos and video, over `overlay-scrim`.
- Not for filters or anything clickable: tags have no hover or focus.

## The consumer provides
- `text`: one to three words, typed in normal case (the style sets the caps).
- `icon` (optional): decorative, hidden from screen readers.

## Props
| Prop | Type | Default |
| --- | --- | --- |
| `text` | string | |
| `tone` | `neutral` `summit` `success` `danger` `overlay` | `neutral` |
| `icon` | ReactNode | |
| `className` | string | |

## Do and don't
- Do use the trek grade words from `TrekCard` (Easy, Moderate, Difficult) so grades read the same everywhere.
- Don't put more than one `summit` tag in a card.
