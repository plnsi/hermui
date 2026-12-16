// bun run new <name> ["Label"]: start ui/<name>/ from the base.
//
// It writes only the sources, in ui/<name>/src/: theme.yaml (a `plugin:` section, then a full copy of the
// base's tokens, so every value is in front of you), an empty styles.css and an about.md to fill in. Then
// it makes reference/ for screenshots, builds the UI (which writes all its public files), and links it
// into Hermes. ui/base/src/theme.yaml describes every token there is to change.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, statSync, symlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { BASE, HERMES_HOME, NAME, SOURCE_SCOPE, TOOLS, UI_DIR, fail, pluginName } from './lib/project.ts'

const [folder, givenLabel] = process.argv.slice(2).filter((arg) => arg !== '--')
if (!folder || !/^[a-z][a-z0-9-]*$/.test(folder)) {
  fail('usage: bun run new <name> ["Label"]   (name: lowercase letters, digits, dashes)')
}
const ui = join(UI_DIR, folder)
const titled = folder.replaceAll('-', ' ').replace(/(^|[^a-z])([a-z])/g, (_m, before, letter) => before + letter.toUpperCase())
const label = givenLabel ?? `${NAME} ${titled}`
const name = pluginName(ui)
if (existsSync(ui)) fail(`ui/${folder}/ already exists`)

const base = readFileSync(join(BASE, 'src/theme.yaml'), 'utf8')
const start = base.indexOf('# ── Text ──')
if (start < 0) fail('ui/base/src/theme.yaml: no `# ── Text ──` heading to copy the tokens from')
mkdirSync(join(ui, 'src'), { recursive: true })
mkdirSync(join(ui, 'reference'))
writeFileSync(
  join(ui, 'src/theme.yaml'),
  `# ${label}. Every token starts at the base (Open WebUI) value: change what this UI does differently.\n` +
    '# ui/base/src/theme.yaml says what each one paints; a token you delete falls back to the base.\n' +
    '# Quote anything starting with #.\n\n' +
    'plugin:\n' +
    `  label: ${label}\n` +
    '  version: "0.1.0"                # bump for each release\n' +
    '  description: Minimal Hermes theme inspired by TODO.\n\n' +
    base.slice(start),
)
writeFileSync(
  join(ui, 'src/styles.css'),
  `/* ${label}'s own rules, after ui/base/src/styles.css. Add one only when a token in theme.yaml can't\n` +
    `   express the change. Scope it to ${SOURCE_SCOPE} like the base; the build rewrites that to\n` +
    `   ${name}. */\n`,
)
writeFileSync(
  join(ui, 'src/about.md'),
  'TODO: one line on what it looks like, inspired by what.\n\n' +
    '- **TODO**: what stands out\n' +
    '- **Light and dark** palettes that follow your Appearance setting\n' +
    '- **Your accent color** from Settings still applies\n' +
    '- **A matching skin** for the CLI and TUI\n\n' +
    `> ${NAME} is an independent project. It is not affiliated with, endorsed by or sponsored by TODO or\n` +
    '> Nous Research. TODO is a trademark of TODO.\n',
)

const { status } = spawnSync(process.execPath, [join(TOOLS, 'build.ts'), folder], { stdio: 'inherit' })
if (status !== 0) process.exit(status ?? 1)
const plugins = join(HERMES_HOME, 'plugins')
const link = join(plugins, name)
if (existsSync(plugins) && statSync(plugins).isDirectory() && !existsSync(link)) {
  symlinkSync(ui, link)
  console.log(`linked ${link} -> ${ui}`)
}
console.log(`
Next:
  1. Put screenshots of the look you're copying in ui/${folder}/reference/.
  2. Turn it on: hermes plugins enable ${name}, then Hermes Market › Plugins, then pick "${label}"
     under Settings › Appearance › Theme.
  3. bun run dev, and edit ui/${folder}/src/theme.yaml and about.md. ui/base/src/theme.yaml says what each token paints.`)
