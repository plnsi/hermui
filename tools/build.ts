// Build every UI's public files from its sources: bun run build [ui ...].
//
// A UI is ui/base plus its own folder. Its sources are all in ui/<ui>/src/:
//   theme.yaml   the `plugin:` details and token values, over ui/base/src/theme.yaml
//   styles.css   rules after ui/base/src/styles.css (optional)
//   icons.ts     icon table changes over ui/base/src/icons.ts (optional)
//   about.md     the top of its README (optional; the description otherwise)
//
// From those and tools/templates/ it writes, in ui/<ui>/: desktop/plugin.js, skins/hermui-<ui>.yaml,
// plugin.yaml, __init__.py, README.md, LICENSE and LICENSES/. Then the root README's table and screenshots of UIs.
// Each UI's icon goes to docs/assets/looks/<ui>.svg (and its catalog banner to <ui>-banner.png), and the Hermes version into the website's
// <span data-hermes-version> marks; the rest of docs/ is hand-written.
// The base is a UI too: everything it builds is published, like any other UI's.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import * as badge from './lib/badge.ts'
import * as glyphs from './lib/glyphs.ts'
import {
  AUTHOR, BASE, DOCS, NAME, SLOGAN, REPO, REQUIRES_HERMES, ROOT, SITE, SOURCE_SCOPE, DONATE, TEMPLATES, YEAR, pluginName, uis,
} from './lib/project.ts'
import { fill, json, jsTemplateLiteral } from './lib/render.ts'
import * as skin from './lib/skin.ts'
import * as theme from './lib/theme.ts'

const read = (path: string) => readFileSync(path, 'utf8')

/** Tokens, the base's rules, the UI's own rules, all scoped to the UI; then its icons. */
async function stylesheet(ui: string, flat: Record<string, theme.Value>, scope: string): Promise<string> {
  const own = join(ui, 'src/styles.css')
  const sheets = [join(BASE, 'src/styles.css'), ...(ui !== BASE && existsSync(own) ? [own] : [])]
  let css = theme.tokenCss(flat) + '\n' + sheets.map((path) => read(path).trimEnd() + '\n').join('\n')
  theme.checkTokens(css, flat)
  css = css.replaceAll(SOURCE_SCOPE, `[data-hermes-theme^='${scope}']`)
  return css + '\n' + glyphs.css(await glyphs.loadTables(ui), scope, glyphs.pixelNames()) + '\n'
}

async function build(ui: string): Promise<void> {
  const t = theme.load(ui)
  const info = theme.pluginInfo(t, ui)
  const name = pluginName(ui)
  const about = join(ui, 'src/about.md')
  const values: Record<string, string> = {
    project: NAME, slogan: SLOGAN, author: AUTHOR, repo: REPO, site: SITE, year: String(YEAR), requires_hermes: REQUIRES_HERMES,
    name, folder: basename(ui), ...info,
    about: existsSync(about) ? read(about).trim() : info.description,
  }

  const desktop = {
    name: `${name}-desktop`, label: info.label, description: info.description.replace(/\.+$/, ''),
    colors: skin.desktopPalette(t, false), darkColors: skin.desktopPalette(t, true),
  }
  const files: Record<string, string> = {
    'desktop/plugin.js': fill('plugin.js', {
      ...values,
      id_js: json(name), label_js: json(info.label), description_js: json(info.description),
      theme_js: json(desktop, 2),
      css_js: jsTemplateLiteral(await stylesheet(ui, theme.tokens(t), name)),
    }),
    [`skins/${name}.yaml`]: skin.yaml(t, name, info.label, info.description),
    'plugin.yaml': fill('plugin.yaml', values),
    '__init__.py': fill('__init__.py', values),
    'README.md': fill('README.md', values),
    'LICENSE': read(join(ROOT, 'LICENSE')),
  }
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(ui, path)), { recursive: true })
    writeFileSync(join(ui, path), text)
  }
  cpSync(join(TEMPLATES, 'LICENSES'), join(ui, 'LICENSES'), { recursive: true })
  mkdirSync(join(DOCS, 'assets/looks'), { recursive: true })
  writeFileSync(join(DOCS, `assets/looks/${basename(ui)}.svg`), badge.svg(t, ui))
  writeFileSync(join(DOCS, `assets/looks/${basename(ui)}-banner.png`), badge.bannerPng(t, ui))
  const kb = Buffer.byteLength(files['desktop/plugin.js']!) >> 10
  console.log(`ui/${basename(ui)}: ${name} ${info.version}, desktop/plugin.js ${kb} KB`)
}

function rootReadme(): void {
  const looks = uis().map((ui) => {
    const info = theme.pluginInfo(theme.load(ui), ui)
    const folder = basename(ui)
    const label = info.label.startsWith(`${NAME} `) ? info.label.slice(NAME.length + 1) : info.label
    const icon = `<img src="docs/assets/looks/${folder}.svg" width="16" height="16" alt="">`
    return { folder, label, icon, description: info.description }
  })
  const rows = looks.map(({ folder, label, icon, description }) =>
    `| ${icon} [${label}](ui/${folder}/) | ${description} | \`hermes plugins install ${REPO}/ui/${folder} --enable\` |`)
  // A light and a dark chat for each look that has both screenshots in docs/assets/.
  const shot = (folder: string, mode: string) => `docs/assets/${folder}-chat-${mode}.webp`
  const gallery = looks
    .filter(({ folder }) => ['light', 'dark'].every((mode) => existsSync(join(ROOT, shot(folder, mode)))))
    .map(({ folder, label, icon }) =>
      `| ${icon} **${label}** | ![${label} in light mode](${shot(folder, 'light')}) | ![${label} in dark mode](${shot(folder, 'dark')}) |`)
  writeFileSync(join(ROOT, 'README.md'), fill('root-README.md', {
    project: NAME, slogan: SLOGAN, repo: REPO, site: SITE, donate: DONATE, requires_hermes: REQUIRES_HERMES,
    rows: rows.join('\n'), gallery: gallery.join('\n'),
  }))
}

/** The website is hand-written, except the Hermes version it names. */
function siteVersion(): void {
  const page = join(DOCS, 'index.html')
  const html = read(page)
  const updated = html.replace(/(<span data-hermes-version>)[^<]*(<\/span>)/g, `$1${REQUIRES_HERMES}$2`)
  if (updated !== html) writeFileSync(page, updated)
}

for (const ui of uis(process.argv.slice(2).filter((arg) => arg !== '--'))) await build(ui)
rootReadme()
siteVersion()
