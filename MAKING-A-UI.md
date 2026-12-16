# Making a UI

A HermUI UI is the shared base plus one folder. The base (`ui/base/`) already turns Hermes into a clean chat
app with Open WebUI's look. A UI changes values first and rules only when it has to. Everything that is the UI's
own lives in `ui/<ui>/src/`; everything else in its folder is built from it. For setting up the project and
opening the pull request, see [CONTRIBUTING.md](CONTRIBUTING.md).

| File | What it is | Edit it? |
| --- | --- | --- |
| `src/theme.yaml` | `plugin:` (label, version, description), then the UI's values: colors for light and dark, fonts, radii, sizes | **Almost all the work** |
| `src/about.md` | The top of its README: one line, a few bullets, the trademark line | Once |
| `src/styles.css` | Rules the tokens can't express, after the base's | Sometimes |
| `src/icons.ts` | Glyphs that differ from the base's Lucide set | Rarely |
| `reference/` | Screenshots of the look being copied, for you only: never commit them | Yes, first |
| Everything else (`plugin.yaml`, `README.md`, `desktop/`, `skins/`, licenses) | Built by `bun run build` from `tools/templates/` | Never |

`ui/base/src/theme.yaml` is the token reference: every key, what it paints, and the base value. Clay
(`ui/clay/src/theme.yaml`) is a finished example.

## 1. Start the folder

```sh
bun run new slate                      # ui/slate, plugin hermui-slate, label "HermUI Slate"
bun run new slate "HermUI Slate Grey"  # or name the label
```

Name the folder after the style, not the product (`clay`, not `claude`): the Hermes catalog turns away
look-alikes that carry another company's name. "Inspired by ChatGPT" in the description and README is fine.
Check the [open issues and pull requests](https://github.com/plnsi/hermui/issues) first, in case someone is
already making the same look.

Then turn it on in Hermes: `hermes plugins enable hermui-<name>`, switch it on in Hermes Market › Plugins,
and pick it in Settings › Appearance › Theme. Run `bun run dev`: every save rebuilds, and Hermes reloads the
theme within seconds.

## 2. Collect screenshots

Put them in `ui/<ui>/reference/`, in **both light and dark**. They are screenshots of someone else's app,
so they stay on your machine: add `reference/` to `.git/info/exclude` and never commit them.

- a chat with your message and a long reply (code block, list, link)
- an empty new chat (the composer on its own)
- the sidebar with several chats, one selected, one hovered
- an open menu, and a tooltip if you can catch one
- a settings page with switches and a segmented control

## 3. Copy the values, in this order

Work from big to small. After each group, save and compare Hermes with the screenshot side by side.

| In the screenshot | Tokens |
| --- | --- |
| The three background colors: left nav, chat list, chat | `rail`, `sidebar`, `canvas` |
| Body text, and grey secondary text | `ink`, `muted` (then `ink-soft`, `pill-ink`, `sidebar-ink`) |
| Your message: fill, corners, padding | `bubble`, `radius-bubble`, `bubble-pad-x`, `bubble-pad-y` |
| The message box: fill, border, corners, shadow, padding | `composer`, `composer-rim`, `radius-composer`, `composer-shadow`, `composer-pad` |
| The send button | `send`, `send-ink`, `radius-send` |
| Reply text size and line height, paragraph spacing | `chat-text`, `chat-line`, `paragraph-gap` |
| How wide the chat column is | `column`, `prose` |
| Font | `sans`, `font-title` |
| Button and field height, their corners | `control-size`, `radius-control` |
| Sidebar rows: corners, selected fill, hover | `radius-row`, `row-selected`, `hover`, `hover-soft` |
| Cards and code blocks | `raised`, `radius-card` |
| Lines between things | `hairline`, `divider`, `header-rule` |
| Header height | `bar-height` |
| Menus: fill, active row, border, corners, shadow | `floating`, `floating-hover`, `menu-rim`, `radius-menu`, `shadow-menu` |
| Buttons with a fill, switches, segmented controls | `control*`, `switch-*`, `track*`, `segment-picked` |
| Dialogs | `elevated*` |
| Tooltips | `tooltip`, `tooltip-rim`, `tooltip-ink` |
| The terminal: accent, status colors | `terminal:` section |

Measure, don't guess. Pick hex values with a color picker on the screenshot, and sizes in CSS pixels: a
Retina screenshot is twice the size, so halve what you measure. A value can point at another token
(`sidebar: var(--hui-canvas)`), and a key you delete falls back to the base.

The accent is the user's: Settings › Appearance picks it, and Hermes passes it in `--portal-raw-accent`. Never
put an accent color in the theme. Point at it instead (`send: var(--portal-raw-accent)`), or leave things ink.

## 4. Rules, only when a value won't do

When the difference is structure rather than a value (something hidden, moved, or a different shape), add a
rule to `ui/<ui>/src/styles.css`:

- Scope it like the base: `:root:root[data-shell='portal'][data-hermes-theme^='hermui'] { ... }`. The build
  rewrites `'hermui'` to the UI's own name, so the rule never leaks into another theme.
- Read tokens (`var(--hui-ink)`) rather than writing colors.
- Find the class or `data-slot` in `ui/base/src/styles.css` first: most parts of the app already have a rule
  there, which shows the selector and what it takes to beat it. Otherwise look it up in
  `vendor/hermes-agent/apps/desktop/src` (see CONTRIBUTING.md for how to fetch it). Never guess.
- If two UIs need the same knob, it belongs in the base: add the token to `ui/base/src/theme.yaml` with the
  base's value, use it in `ui/base/src/styles.css`, and check that the other UIs still look the same.

## 5. Icons

`ui/base/src/icons.ts` maps Hermes' pixel icons to Lucide. A UI's `src/icons.ts` exports only what differs.
Plain objects and sets merge into the base's, anything else replaces it; import the base's tables to extend a list:

```ts
import * as BASE from '../../base/src/icons.ts'
export const STROKE = '2'                                     // heavier lines
export const MAP = { gear: 'cog' }                             // one icon swapped
export const RAW = [...BASE.RAW, ['.some-new-icon', 'star']]  // extend a list
```

## 6. Before publishing

- `src/theme.yaml`: a real `description` and `version: "1.0.0"` under `plugin:`.
- `src/about.md`: fill in the TODOs, including whose trademark the name it's inspired by is.
- `bun run build` writes the UI's README and its row in the root README; read both.
- `git add ui/<ui> README.md && bun run check <ui>` passes with only the `[data-slot]` warning.
- Look at it in both modes, in the chat, Settings, a menu, a dialog and the CLI (`bun run skin`,
  `hermes skin use hermui-<name>`).
- Take a light and a dark screenshot of the chat for the pull request, following the screenshot rules in
  CONTRIBUTING.md.
