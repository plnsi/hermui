# Contributing to HermUI

Thanks for helping. Bug reports, fixes, new looks and better docs are all welcome. This page covers how to
report a problem, set up the project, and get a pull request merged.

- [Reporting a problem](#reporting-a-problem)
- [Before you start on a change](#before-you-start-on-a-change)
- [Setting up](#setting-up)
- [Fixing something in a look](#fixing-something-in-a-look)
- [Adding a new look](#adding-a-new-look)
- [Screenshots](#screenshots)
- [Opening a pull request](#opening-a-pull-request)

## Reporting a problem

[Open an issue](https://github.com/plnsi/hermui/issues/new/choose) and include:

- The look (Clay, Base, …) and whether it happens in light mode, dark mode or both.
- Your Hermes version (Settings › About, or `hermes --version`) and your OS.
- A screenshot of the problem, and what you expected instead.

Search the [open issues](https://github.com/plnsi/hermui/issues) first; if yours is already there, add a 👍
or your details to it rather than opening a new one.

Most problems after a Hermes update are a class or token that the app renamed. Saying which Hermes version
it started in helps a lot.

## Before you start on a change

- **Small fixes** (a wrong color, a misaligned icon, a typo): go ahead and open a pull request.
- **Bigger changes** (a new look, a new token, anything that changes every look): open an issue first, so
  we can agree on the approach before you put time into it.
- Say on the issue that you're working on it, so two people don't do the same work.

## Setting up

You need [Hermes](https://hermesagent.com) (the desktop app), [Bun](https://bun.sh) and git.

1. Fork the repository on GitHub, then clone your fork and make a branch:

   ```sh
   git clone https://github.com/<you>/hermui.git
   cd hermui
   git switch -c fix/clay-sidebar-hover
   bun install
   ```

2. Keep local files out of git. The repository has no `.gitignore`, so add these lines to
   `.git/info/exclude` in your clone:

   ```text
   node_modules/
   vendor/
   reference/
   .DS_Store
   ```

3. Link the look you're working on into Hermes, so it loads straight from your clone:

   ```sh
   hermes plugins remove hermui-clay                      # if you installed it the normal way
   ln -s "$PWD/ui/clay" ~/.hermes/plugins/hermui-clay
   hermes plugins enable hermui-clay
   ```

   Then switch it on in **Hermes Market › Plugins** and pick it in **Settings › Appearance › Advanced ›
   Theme**.

4. Run `bun run dev`. Every save rebuilds, and Hermes reloads the look within seconds. If it doesn't, run
   **Reload desktop plugins** from ⌘K.

To look up Hermes' own class names and tokens, fetch its source for the version in `package.json`
(`v1.0.4` here) into `vendor/`:

```sh
git clone --depth 1 --branch v1.0.4 --filter=blob:none --sparse \
  https://github.com/NousResearch/hermes-agent.git vendor/hermes-agent
git -C vendor/hermes-agent sparse-checkout set apps/desktop
```

### Commands

```sh
bun run dev            # rebuild on every save
bun run build          # build every look once; `bun run build clay` for one
bun run new <name>     # start a new look in ui/<name>/ and link it into Hermes
bun run skin           # copy every look's terminal skin into ~/.hermes/skins
bun run check          # Hermes' plugin validator on each look, as staged in git
bunx tsc               # typecheck the tools
```

There are no tests. Changes are checked by looking at them in Hermes.

## Fixing something in a look

Each look is the shared base (`ui/base/`) plus its own folder (`ui/<look>/`). Find where the thing you want to
change lives:

| What | Where |
| --- | --- |
| A color, font, size or corner of one look | `ui/<look>/src/theme.yaml` |
| A rule only one look needs | `ui/<look>/src/styles.css` |
| Behavior every look shares | `ui/base/src/styles.css` |
| A new setting more than one look could use | a token in `ui/base/src/theme.yaml` |
| Icons | `ui/base/src/icons.ts`, or `ui/<look>/src/icons.ts` for one look |
| The build, templates and generated files | `tools/` |

The rules that keep looks working:

- **Edit sources, never built files.** Everything in `ui/<look>/` outside `src/` (`README.md`, `plugin.yaml`,
  `desktop/`, `skins/`, licenses) and the root `README.md` are written by `bun run build`. Change the source or
  the template in `tools/templates/`, then build, and commit both.
- **Prefer a token to a rule.** Most of a look is token values. Write a CSS rule only for what a value can't
  express.
- **Scope every rule.** Start from `:root:root[data-shell='portal'][data-hermes-theme^='hermui']`, like the
  rules around it; the build narrows it to each look.
- **Colors live in `theme.yaml`.** A color that differs between light and dark is a `["light", "dark"]` pair
  there, never a literal in a rule. Never hard-code an accent: the user picks it in Settings.
- **A change to `ui/base/` changes every look.** Check each of them after one, not only the look you were
  fixing.
- **Stay inside the plugin rules.** Looks follow the Hermes catalog's
  [admission rules](https://hermesagent.com/docs/developer-guide/plugins/catalog-submission): only the plugin
  SDK, no network, no reading or rewriting the app's page.
- **Use real selectors.** Look up classes and `data-slot`s in `vendor/hermes-agent/apps/desktop/src`; don't
  guess them.

## Adding a new look

Read [MAKING-A-UI.md](MAKING-A-UI.md), which walks through it from screenshots to publishing. The short version:

1. Open an issue proposing the look, so nobody else starts the same one.
2. `bun run new <name>`. Name it after a style (`clay`, `slate`), never after a product or company: the
   Hermes catalog turns away look-alikes that carry another company's name. "Inspired by …" in the
   description is fine.
3. Copy values into `src/theme.yaml` first; add `src/styles.css` rules only where needed.
4. Fill in `src/about.md`, including the trademark line, and set `version: "1.0.0"`.
5. Keep your reference screenshots of the other app in `ui/<name>/reference/` and never commit them: they
   aren't ours to publish.

## Screenshots

**Every pull request that changes how anything looks must include a before and an after screenshot**, taken
the same way so they can be compared side by side. Pull requests without them will be asked for them before
review.

- Same window size, same conversation, same part of the app in both.
- Show light and dark if the change affects both.
- Crop to the area that changed, or mark it, when the change is small.
- Nothing personal: the repository is public. Use a throwaway conversation, give sidebar chats neutral
  made-up titles, and keep names, emails, file paths and account details out of frame. Paint out anything that
  slips through.

On macOS, `⌘⇧4` then Space captures one window. Drag the images into the pull request description on GitHub;
don't commit them, unless you're updating the website's own screenshots in `docs/assets/`.

## Opening a pull request

1. Build and check:

   ```sh
   bun run build
   git add -A
   bun run check          # passes with one warning per look, about [data-slot] selectors
   bunx tsc               # if you changed tools/
   ```

2. Commit with a short, present-tense message in the
   [Conventional Commits](https://www.conventionalcommits.org) style the history uses, naming the look when
   there is one:

   ```text
   fix(clay): keep the sidebar hover inside the row
   feat(slate): add the Slate look
   docs: explain the screenshot rules
   ```

3. Push your branch and open a pull request against `main`. The template asks for:
   - what changed and why, with `Fixes #123` if it closes an issue;
   - the looks you checked, in light and dark;
   - your Hermes version;
   - the before and after screenshots.

4. Keep a pull request to one fix or one look. Two unrelated fixes are easier to review, and to undo, as two
   pull requests.

Reviews may ask for changes; push them to the same branch and the pull request updates itself.

## License

HermUI is [MIT licensed](LICENSE). By opening a pull request you agree that your contribution is released under
the same license.
