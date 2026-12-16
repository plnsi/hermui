# HermUI Flint

Dark, rounded [Hermes](https://hermesagent.com) theme inspired by Grok.

| Dark | Light |
| --- | --- |
| ![Flint in dark mode: a chat with a code block, a table, inline code and a link](../../docs/assets/flint-chat-dark.webp) | ![The same chat with Flint in light mode](../../docs/assets/flint-chat-light.webp) |

- **Round, rimmed controls**: toolbar buttons are filled circles, labelled buttons are pills, and a hairline edge outlines every card, menu and the composer
- **Settings in grouped cards**, with faint rules between rows
- **Replies on cards**, your messages filled with your accent color, and a pill composer
- **Near-black in two steps**: a darker nav, the chat a shade lighter, one grey for every surface
- **Light and dark** palettes that follow your Appearance setting
- **Lucide icons** in place of the pixel-art set
- **A matching skin** for the CLI and TUI

> HermUI is an independent project. It is not affiliated with, endorsed by or sponsored by xAI or
> Nous Research. Grok is a trademark of xAI.

Part of [HermUI](../../README.md): Hermes desktop app skins, inspired by the chat apps you use every day. See them all at [https://plnsi.github.io/hermui/](https://plnsi.github.io/hermui/).

## Install

Made for Hermes 1.0.5, and only that release: it is checked against it, so a newer Hermes switches
it off until it is updated for that release. Run `hermes plugins update` after a Hermes update.

```sh
hermes plugins install plnsi/hermui/ui/flint --enable
```

Then, in the desktop app:

1. Open **Hermes Market › Plugins** and check that **HermUI Flint** is on. `--enable` switches it on; without it, turn it on here.
2. Open **Settings › Appearance**, find **Theme** under **Advanced**, and pick **HermUI Flint**.

### CLI and TUI

The terminal skin is optional, and is a file you copy yourself:

```sh
mkdir -p ~/.hermes/skins
cp ~/.hermes/plugins/hermui-flint/skins/hermui-flint.yaml ~/.hermes/skins/
hermes skin use hermui-flint
```

Hermes shares the active skin with the desktop app, so this also switches the desktop to HermUI Flint while the
plugin is on.

## Update

```sh
hermes plugins update hermui-flint
```

If you use the terminal skin, copy it again afterwards.

## Uninstall

Pick another theme in Settings first, then:

```sh
hermes plugins remove hermui-flint
```

If you installed the terminal skin:

```sh
hermes skin use default
rm ~/.hermes/skins/hermui-flint.yaml
```

## What it does to your app

HermUI Flint registers one theme and adds one stylesheet, which only applies while HermUI Flint is the active theme.
Turning the plugin off removes both. It makes no network requests, reads no files or credentials, stores
nothing, and adds no tools, hooks or background processes. The script uses only the plugin SDK and standard
browser APIs to register the theme, attach the stylesheet, and follow the CLI skin through the root
`data-hermes-theme` attribute; it never queries the app's elements or patches its code.

Hermes doesn't load plugins in its Quick Entry window, so that one keeps the default look.

The stylesheet selects Hermes' own markup hooks (`data-slot`, `data-tree-group` and similar) and masks Lucide
icons over the built-in pixel set with CSS, so a Hermes update can change that markup and undo a detail until
HermUI Flint catches up. If something looks off, please
[open an issue](https://github.com/plnsi/hermui/issues) with your Hermes version and a screenshot.

## What's in this folder

| File | What it is |
| --- | --- |
| `desktop/plugin.js` | The desktop theme: a little code, then the colors and CSS |
| `skins/hermui-flint.yaml` | The terminal skin |
| `plugin.yaml` | The plugin's name, version and description |
| `__init__.py` | Does nothing; Hermes expects every plugin to have one |
| `src/` | The sources the files above are built from: `theme.yaml` holds the colors and sizes |

Issues and pull requests are welcome. Change the files in `src/`, then run `bun run build` at the root of the
repository, which rewrites everything else here. The root README says more.

## License

[MIT](LICENSE). Icons are from [Lucide](https://lucide.dev) ([ISC](LICENSES/lucide.txt)); the GitHub mark is
from [Simple Icons](https://simpleicons.org) (CC0).
