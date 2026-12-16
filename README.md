<p align="center">
  <a href="https://plnsi.github.io/hermui/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/assets/logo-dark.svg">
      <img src="docs/assets/logo.svg" alt="HermUI logo" width="80" height="80">
    </picture>
  </a>
</p>

<h1 align="center">HermUI</h1>

<p align="center">
  <b>Hermes desktop app skins, inspired by the chat apps you use every day.</b>
</p>

<p align="center">
  <a href="#install"><img alt="Made for Hermes 1.0.5" src="https://img.shields.io/badge/Hermes-1.0.5-d97757?labelColor=252424"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-9e9e9e?labelColor=252424"></a>
  <a href="https://plnsi.github.io/hermui/"><img alt="Website" src="https://img.shields.io/badge/website-HermUI-eeeeee?labelColor=252424"></a>
  <a href="https://ko-fi.com/plnsi"><img alt="Support on Ko-fi" src="https://img.shields.io/badge/Ko--fi-support-ff5e5b?labelColor=252424"></a>
</p>

<p align="center">
  <a href="#looks"><b>Looks</b></a> ·
  <a href="#install"><b>Install</b></a> ·
  <a href="#what-it-does-to-your-app"><b>What it changes</b></a> ·
  <a href="#contributing"><b>Contribute</b></a> ·
  <a href="#support-hermui"><b>Support</b></a> ·
  <a href="https://plnsi.github.io/hermui/"><b>Website</b></a>
</p>

| Hermes, as it ships | With HermUI Base |
| --- | --- |
| ![Hermes as it ships](docs/assets/hermes-chat-dark.webp) | ![The same chat with HermUI Base](docs/assets/base-chat-dark.webp) |

[Drag to compare on the website.](https://plnsi.github.io/hermui/#compare)

Each look is its own plugin in its own folder under `ui/`, so you install only the ones you want and switch
them off whenever you like. Hermes itself is never modified.

## Looks

| Look | What it looks like | Install |
| --- | --- | --- |
| <img src="docs/assets/looks/base.svg" width="16" height="16" alt=""> [Base](ui/base/) | Clean, neutral Hermes theme inspired by Open WebUI. | `hermes plugins install plnsi/hermui/ui/base --enable` |
| <img src="docs/assets/looks/clay.svg" width="16" height="16" alt=""> [Clay](ui/clay/) | Minimal Hermes theme inspired by Claude. | `hermes plugins install plnsi/hermui/ui/clay --enable` |
| <img src="docs/assets/looks/flint.svg" width="16" height="16" alt=""> [Flint](ui/flint/) | Dark, rounded Hermes theme inspired by Grok. | `hermes plugins install plnsi/hermui/ui/flint --enable` |
| <img src="docs/assets/looks/graphite.svg" width="16" height="16" alt=""> [Graphite](ui/graphite/) | Minimal Hermes theme inspired by ChatGPT. | `hermes plugins install plnsi/hermui/ui/graphite --enable` |

| Look | Light | Dark |
| --- | --- | --- |
| <img src="docs/assets/looks/base.svg" width="16" height="16" alt=""> **Base** | ![Base in light mode](docs/assets/base-chat-light.webp) | ![Base in dark mode](docs/assets/base-chat-dark.webp) |
| <img src="docs/assets/looks/clay.svg" width="16" height="16" alt=""> **Clay** | ![Clay in light mode](docs/assets/clay-chat-light.webp) | ![Clay in dark mode](docs/assets/clay-chat-dark.webp) |
| <img src="docs/assets/looks/flint.svg" width="16" height="16" alt=""> **Flint** | ![Flint in light mode](docs/assets/flint-chat-light.webp) | ![Flint in dark mode](docs/assets/flint-chat-dark.webp) |
| <img src="docs/assets/looks/graphite.svg" width="16" height="16" alt=""> **Graphite** | ![Graphite in light mode](docs/assets/graphite-chat-light.webp) | ![Graphite in dark mode](docs/assets/graphite-chat-dark.webp) |

More are on the way, all built on the same base. Each look's README covers the terminal skin, updating and
removing it.

## Install

Made for Hermes 1.0.5, and only that release: each look is checked against it, so a newer Hermes
switches the looks off until they are updated for it. Run `hermes plugins update` after a Hermes update.

Install a look with the command from the table, for example:

```sh
hermes plugins install plnsi/hermui/ui/base --enable
```

Then, in the desktop app:

1. Open **Hermes Market › Plugins** and check that the look is on. `--enable` switches it on; without it, turn it on here.
2. Open **Settings › Appearance**, expand **Advanced**, and pick it under **Theme**.

To go back, pick another theme, then `hermes plugins remove hermui-<look>`.

## What it does to your app

A look registers one theme and adds one stylesheet, which applies only while that theme is active. Turning
the plugin off removes both.

- No network requests
- Reads no files or credentials, and stores nothing
- No tools, hooks or background processes
- Only the plugin SDK: it registers a theme and a stylesheet, with no DOM queries and no patched functions

The stylesheet selects Hermes' own markup hooks (`data-slot`, `data-tree-group` and similar) and masks Lucide
icons over the built-in pixel set, so an app update can change that markup and undo a detail until the look
catches up. If something looks off, please [open an issue](https://github.com/plnsi/hermui/issues) with your Hermes
version and a screenshot.

> HermUI is an independent project. It is not affiliated with, endorsed by or sponsored by Nous Research
> or by the makers of the apps its looks are inspired by. Their names are trademarks of their owners.

## Contributing

Fixes, new looks and bug reports are all welcome. [CONTRIBUTING.md](CONTRIBUTING.md) covers how to report a
problem, set up the project, and open a pull request. A pull request that changes how a look appears needs a
before and after screenshot.

To make a look of your own, follow [MAKING-A-UI.md](MAKING-A-UI.md). In short, with [Bun](https://bun.sh):

```sh
bun install                  # once
bun run dev                  # rebuilds on every save
bun run build                # or once
bun run new <name>           # start a new look in ui/<name>/ and link it into Hermes
```

Every look is `ui/base` plus its own `src/` folder; the base is a look of its own too. `ui/base/src/theme.yaml`
lists every token a look can set (colors for light and dark, fonts, corners, sizes), with what each one paints
and its default, which is Open WebUI's look. A look's `src/theme.yaml` changes the ones it does differently, and
its `src/styles.css` adds the rules a token can't express. Everything else in a look's folder is built from
those by `tools/build.ts`, from the templates in `tools/templates/`, so edit the sources, never the built files.
Hermes reloads a linked plugin within seconds of a build.

## Support HermUI

HermUI is free and stays free. If it makes your Hermes nicer to look at every day, you can
[buy me a coffee on Ko-fi](https://ko-fi.com/plnsi), once or monthly. It pays for the time spent keeping every look in step
with each Hermes release. A star or a bug report helps too.

## License

[MIT](LICENSE). Each look lists the licenses of the icons it uses in its own `LICENSES/` folder. The website's
fonts (Geist, Silkscreen) are under the SIL Open Font License, in [`docs/assets/fonts/OFL.txt`](docs/assets/fonts/OFL.txt).
