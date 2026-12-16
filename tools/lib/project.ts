// Facts about the project that more than one file needs: set them here, once.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, join, resolve } from 'node:path'

export const ROOT = resolve(import.meta.dir, '../..')
export const UI_DIR = join(ROOT, 'ui')
export const BASE = join(UI_DIR, 'base')
export const TOOLS = join(ROOT, 'tools')
export const TEMPLATES = join(TOOLS, 'templates')
export const LUCIDE = join(ROOT, 'node_modules/lucide-static/icons')
export const HERMES_HOME = process.env.HERMES_HOME || join(homedir(), '.hermes')

export const NAME = 'HermUI' // how the project is written in prose
export const PREFIX = 'hermui' // how it is written in identifiers: plugin names, skins, the CSS scope
export const SLOGAN = 'Hermes desktop app skins, inspired by the chat apps you use every day.' // the one tagline: READMEs; keep docs/index.html and package.json in step
export const AUTHOR = 'plnsi'
export const REPO = 'plnsi/hermui'
export const SITE = 'https://plnsi.github.io/hermui/' // GitHub Pages, served from docs/
export const DONATE = `https://ko-fi.com/${AUTHOR}` // Ko-fi; keep .github/FUNDING.yml and docs/index.html in step
export const YEAR = 2026
// The Hermes release the UIs are made for and checked against: package.json's version, which follows Hermes'
// own. Bump it after matching a new Hermes release; the plugins pin it exactly (==), and the website shows it.
export const REQUIRES_HERMES: string = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version
export const DOCS = join(ROOT, 'docs')

// The shared CSS is written against this scope; the build swaps in each UI's own plugin name.
export const SOURCE_SCOPE = `[data-hermes-theme^='${PREFIX}']`

/** Stop the tool with a message, as a user error rather than a stack trace. */
export function fail(message: string): never {
  console.error(message)
  process.exit(1)
}

/** ui/clay -> hermui-clay. The plugin, its skin, its CSS scope and its symlink all use it. */
export function pluginName(ui: string): string {
  return `${PREFIX}-${basename(ui)}`
}

/** The UI folders to work on: the ones named, or every folder under ui/ with a src/theme.yaml. */
export function uis(names: string[] = []): string[] {
  if (names.length) {
    const found = names.map((name) => join(UI_DIR, name))
    for (const ui of found) {
      if (!existsSync(join(ui, 'src/theme.yaml'))) fail(`ui/${basename(ui)}/src/theme.yaml not found`)
    }
    return found
  }
  // The base first, then the rest by name: the order of the README and the build.
  return readdirSync(UI_DIR)
    .sort((a, b) => Number(b === 'base') - Number(a === 'base') || a.localeCompare(b))
    .map((name) => join(UI_DIR, name))
    .filter((ui) => existsSync(join(ui, 'src/theme.yaml')))
}
