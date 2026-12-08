The Padaaw logo files, generated from the same drawing as the `Logo` component. Use them as they are: never redraw, recolour, stretch or crop them, and keep clear space of at least the summit dot's width around them.

| File | Ink | Use |
| --- | --- | --- |
| `padaaw-lockup.svg` | `brand-ink` #111111, summit dot `summit` #ffb000 | The main logo, mark and wordmark, on light grounds (`bg`, `bg-subtle`). |
| `padaaw-lockup-white.svg` | `overlay-ink` #ffffff, summit dot `summit` | Mark and wordmark on photos, video and dark grounds. |
| `padaaw-mark.svg` | `brand-ink`, summit dot `summit` | The mark alone on light grounds, where space is tight or the name is already on screen. |
| `padaaw-mark-white.svg` | `overlay-ink`, summit dot `summit` | The mark alone on photos, video and dark grounds. |
| `padaaw-mark-mono.svg` | `brand-ink` only | One colour: stamps, embroidery, single-ink print. |
| `padaaw-app-icon.svg` | white mark on a `brand-ink` tile with `radius-icon` corners | App stores and social avatars. |
| `favicon.svg` | as the app icon, simplified drawing | Browser tabs, 16 to 24 px. Below 24 px the route cut is dropped. |

The files use fixed colours, so they don't follow the theme. On a page that switches themes, use the `Logo` component, which takes its colours from the tokens.
