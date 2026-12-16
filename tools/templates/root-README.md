{{# The repository's README. {{rows}} is one table row per published UI, from its src/theme.yaml; {{gallery}} one row of light and dark screenshots per UI that has them. Images live in docs/assets/, which the website (docs/index.html) shares. }}
<p align="center">
  <a href="{{site}}">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/assets/logo-dark.svg">
      <img src="docs/assets/logo.svg" alt="{{project}} logo" width="80" height="80">
    </picture>
  </a>
</p>

<h1 align="center">{{project}}</h1>

<p align="center">
  <b>{{slogan}}</b>
</p>

<p align="center">
  <a href="#install"><img alt="Made for Hermes {{requires_hermes}}" src="https://img.shields.io/badge/Hermes-{{requires_hermes}}-d97757?labelColor=252424"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-9e9e9e?labelColor=252424"></a>
  <a href="{{site}}"><img alt="Website" src="https://img.shields.io/badge/website-{{project}}-eeeeee?labelColor=252424"></a>
  <a href="{{donate}}"><img alt="Support on Ko-fi" src="https://img.shields.io/badge/Ko--fi-support-ff5e5b?labelColor=252424"></a>
</p>

<p align="center">
  <a href="#looks"><b>Looks</b></a> ·
  <a href="#install"><b>Install</b></a> ·
  <a href="#what-it-does-to-your-app"><b>What it changes</b></a> ·
  <a href="#contributing"><b>Contribute</b></a> ·
  <a href="#support-hermui"><b>Support</b></a> ·
  <a href="{{site}}"><b>Website</b></a>
</p>

| Hermes, as it ships | With HermUI Base |
| --- | --- |
| ![Hermes as it ships](docs/assets/hermes-chat-dark.webp) | ![The same chat with HermUI Base](docs/assets/base-chat-dark.webp) |

[Drag to compare on the website.]({{site}}#compare)

Each look is its own plugin in its own folder under `ui/`, so you install only the ones you want and switch
them off whenever you like. Hermes itself is never modified.

## Looks

| Look | What it looks like | Install |
| --- | --- | --- |
{{rows}}

| Look | Light | Dark |
| --- | --- | --- |
{{gallery}}

More are on the way, all built on the same base. Each look's README covers the terminal skin, updating and
removing it.

## Install

Made for Hermes {{requires_hermes}}, and only that release: each look is checked against it, so a newer Hermes
switches the looks off until they are updated for it. Run `hermes plugins update` after a Hermes update.

Install a look with the command from the table, for example:

```sh
hermes plugins install {{repo}}/ui/base --enable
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
catches up. If something looks off, please [open an issue](https://github.com/{{repo}}/issues) with your Hermes
version and a screenshot.

> {{project}} is an independent project. It is not affiliated with, endorsed by or sponsored by Nous Research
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
[buy me a coffee on Ko-fi]({{donate}}), once or monthly. It pays for the time spent keeping every look in step
with each Hermes release. A star or a bug report helps too.

## License

[MIT](LICENSE). Each look lists the licenses of the icons it uses in its own `LICENSES/` folder. The website's
fonts (Geist, Silkscreen) are under the SIL Open Font License, in [`docs/assets/fonts/OFL.txt`](docs/assets/fonts/OFL.txt).
