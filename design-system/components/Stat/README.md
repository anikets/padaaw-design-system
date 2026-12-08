One figure with its label and unit, set in Teko, as a one-item description list.

## When to use
- Distance, altitude, days, time: any real number about a trek.
- `web` on pages, `compact` in cards and tables, `video` on 1080 px canvases (uses `video-stat` and `video-label`).
- Several stats in a row: wrap them in a list (`<ul>`), as `TrekCard` does.

## The consumer provides
- `label` ("Max altitude"), `value` and usually `unit` ("m", "km", "days").
- A number `value` gets Indian digit grouping (1,23,456) and at most `maximumFractionDigits` decimals. A string is shown as it is, for values like "6:42".

## Props
| Prop | Type | Default |
| --- | --- | --- |
| `label` | string | |
| `value` | number or string | |
| `unit` | string | |
| `size` | `compact` `web` `video` | `web` |
| `maximumFractionDigits` | number | 1 |
| `className` | string | |

## Do and don't
- Do use real figures only. Never round to make a number sound bigger.
- Do type the unit in lower case; the component shows it in caps, at 60% of the figure.
- Don't colour a figure to rank it. The label is `ink-muted` (on video it takes the surrounding text colour); set `--stat-label-colour` on a parent to change it.
