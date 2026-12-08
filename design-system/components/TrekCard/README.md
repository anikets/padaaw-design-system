A trek at a glance: photo, grade, name, region and up to three figures.

## When to use
- Lists and grids of treks on the website, and trek pickers.
- Pass `href` to make the whole card a link (a stretched link on the title, so screen readers hear one link, not a card of them).

## The consumer provides
- `title` ("Kedarkantha"), `region` ("Uttarakhand, Garhwal") and `difficulty`.
- `stats`: up to three `{ label, value, unit }`, usually days, distance and max altitude.
- `imageSrc` (cropped to 4:3; a `bg-raised` placeholder without one) and `imageAlt` only if the photo says more than the title.
- `headingLevel` (2, 3 or 4) to fit the page outline; default 3.
- The container width: the card fills it. 280 to 360 px reads best.

## Difficulty
| Value | Word | Tag tone |
| --- | --- | --- |
| `easy` | Easy | success |
| `easy-moderate` | Easy-moderate | success |
| `moderate` | Moderate | summit |
| `moderate-difficult` | Moderate-difficult | danger |
| `difficult` | Difficult | danger |

## Props
| Prop | Type | Default |
| --- | --- | --- |
| `title` | string | |
| `region` | string | |
| `difficulty` | see above | |
| `stats` | TrekStat[] | |
| `imageSrc`, `imageAlt` | string | `imageAlt` empty |
| `href` | string | |
| `headingLevel` | 2, 3, 4 | 3 |
| `className` | string | |

## Do and don't
- Do keep cards square-cornered (`radius-0`) with a `line` outline; hover lifts to `shadow-2`.
- Don't add buttons inside a linked card.
