An action or a link styled as one, in four variants and three sizes.

## When to use
- `summit` for the one amber call to action on a screen ("Make my trek film"). Never two on one screen.
- `primary` (ink fill) for the main action when amber is already in use, or on forms.
- `secondary` (outlined in `line-strong`) for the alternative next to a primary.
- `ghost` for low-weight actions: "Skip for now", "Cancel".
- Pass `href` when it goes somewhere: it renders a real `<a>`. Without it, a `<button type="button">`.

## The consumer provides
- `text`: the label, in sentence case, short and specific ("Upload photos", not "Submit").
- `onClick` or `href`. `icon` (optional) is decorative and hidden from screen readers, so the label must stand alone.

## Props
| Prop | Type | Default | |
| --- | --- | --- | --- |
| `text` | string | | Label, sentence case. |
| `variant` | `primary` `secondary` `summit` `ghost` | `primary` | |
| `size` | `s` `m` `l` | `m` | Minimum height 36, 44, 56 px. |
| `icon` | ReactNode | | Before the label, decorative. |
| `href` | string | | Renders `<a>`. |
| `fullWidth` | boolean | false | Stretch to the container. |
| `disabled` | boolean | false | `bg-subtle` with `ink-muted`. A disabled link drops `href` and gets `aria-disabled`. |
| `onClick` | (event) => void | | Not called while disabled. |

## Do and don't
- Do keep the `focus` ring: every button shows `focus-width` solid at `focus-offset` on keyboard focus.
- Do use `size="l"` for the hero call to action and `s` only in dense tables.
- Don't put text other than `on-summit` on a summit fill, or set button labels in caps.
- Don't round more than `radius-s`.
