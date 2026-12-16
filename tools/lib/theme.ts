// theme.yaml: reading it, layering a UI's over the base's, and turning it into CSS tokens.
import { readFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { BASE, SOURCE_SCOPE, fail } from './project.ts'

export type Value = string | [light: string, dark: string] // one value for both modes, or a pair
export type Theme = Record<string, Record<string, Value>>

// Sections that are not CSS tokens: the plugin's own details, and the terminal skin's extra colours.
const NOT_TOKENS = ['plugin', 'terminal']

function unquote(value: string): string {
  value = value.trim()
  return value.length > 1 && value[0] === value.at(-1) && `"'`.includes(value[0]!) ? value.slice(1, -1) : value
}

/** Split on commas outside parentheses: `"#fff", light-dark(a, b)` is two values. */
function splitTop(text: string): string[] {
  const parts: string[] = []
  let depth = 0
  let cur = ''
  for (const ch of text) {
    depth += Number(ch === '(') - Number(ch === ')')
    if (ch === ',' && depth === 0) {
      parts.push(cur)
      cur = ''
    } else cur += ch
  }
  return [...parts, cur].map(unquote)
}

/** A theme file as {section: {key: value}}. Only the YAML the theme files use: top-level section names,
 * indented `key: value` lines, and comments (`# ...` after a space, or a whole line). */
export function read(path: string): Theme {
  const sections: Theme = {}
  let current: Record<string, Value> | undefined
  readFileSync(path, 'utf8')
    .split(/\r?\n/)
    .forEach((raw, i) => {
      const line = raw.replace(/(^|\s)#\s.*$|^\s*#.*$/, '').trimEnd()
      if (!line.trim()) return
      if (!line.startsWith(' ')) {
        current = sections[line.replace(/:+$/, '').trim()] ??= {}
        return
      }
      const stripped = line.trim()
      const colon = stripped.indexOf(':')
      if (colon < 0 || !current) fail(`${path}:${i + 1}: expected \`key: value\` under a section`)
      const key = stripped.slice(0, colon)
      const value = stripped.slice(colon + 1).trim()
      if (value.startsWith('[') && value.endsWith(']')) {
        const pair = splitTop(value.slice(1, -1))
        if (pair.length !== 2) fail(`${path}:${i + 1}: a pair is ["light", "dark"]`)
        current[key] = [pair[0]!, pair[1]!]
      } else current[key] = unquote(value)
    })
  return sections
}

/** The base theme with the UI's values on top. The `plugin` section is the UI's own, never inherited,
 * and a token the base doesn't have is a typo. */
export function load(ui: string): Theme {
  const theme = read(join(BASE, 'src/theme.yaml'))
  if (ui === BASE) return theme
  const own = read(join(ui, 'src/theme.yaml'))
  theme.plugin = own.plugin ?? {}
  delete own.plugin
  const known: Record<string, string> = {}
  for (const [section, keys] of Object.entries(theme)) {
    if (section !== 'plugin') for (const key of Object.keys(keys)) known[key] = section
  }
  for (const keys of Object.values(own)) {
    for (const [key, value] of Object.entries(keys)) {
      const section = known[key]
      if (!section) fail(`ui/${basename(ui)}/src/theme.yaml: unknown token '${key}' (see ui/base/src/theme.yaml)`)
      theme[section]![key] = value
    }
  }
  return theme
}

export type PluginInfo = { label: string; version: string; description: string } & Record<string, string>

/** label, version and description from the `plugin` section. */
export function pluginInfo(theme: Theme, ui: string): PluginInfo {
  const info = Object.fromEntries(Object.entries(theme.plugin ?? {}).map(([k, v]) => [k, String(v)]))
  const missing = ['label', 'version', 'description'].filter((key) => !info[key])
  if (missing.length) fail(`ui/${basename(ui)}/src/theme.yaml: \`plugin:\` needs ${missing.join(', ')}`)
  return info as PluginInfo
}

export function mode(value: Value, dark: boolean): string {
  return Array.isArray(value) ? value[dark ? 1 : 0] : value
}

/** Every CSS token, plus the ones made from others: ink's rgb channels, and both canvases at once
 * (Settings' previews show the light and dark chat side by side). */
export function tokens(theme: Theme): Record<string, Value> {
  const flat: Record<string, Value> = {}
  for (const [section, keys] of Object.entries(theme)) {
    if (!NOT_TOKENS.includes(section)) Object.assign(flat, keys)
  }
  const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ')
  flat['ink-rgb'] = [channels(resolve(flat, 'ink', false)), channels(resolve(flat, 'ink', true))]
  flat['canvas-light'] = resolve(flat, 'canvas', false)
  flat['canvas-dark'] = resolve(flat, 'canvas', true)
  return flat
}

/** A token's value in one mode, following var(--hui-...) references down to a literal. */
export function resolve(flat: Record<string, Value>, key: string, dark: boolean): string {
  const value = mode(flat[key]!, dark)
  const ref = /^var\(--hui-([a-z0-9-]+)\)$/.exec(value)
  return ref ? resolve(flat, ref[1]!, dark) : value
}

export function tokenCss(flat: Record<string, Value>): string {
  const entries = Object.entries(flat)
  const dark = entries.map(([key, value]) => `  --hui-${key}: ${mode(value, true)};\n`).join('')
  const light = entries
    .filter(([, value]) => Array.isArray(value))
    .map(([key, value]) => `  --hui-${key}: ${mode(value, false)};\n`)
    .join('')
  return (
    '/* ───── Tokens (dark, and values shared by both modes; then light) ───── */\n' +
    `:root:where(${SOURCE_SCOPE}) {\n${dark}}\n` +
    `:root:where(${SOURCE_SCOPE}):not(.dark) {\n${light}}\n`
  )
}

/** Every var(--hui-x) the CSS reads is a theme token or a variable the CSS sets itself. */
export function checkTokens(css: string, flat: Record<string, Value>): void {
  const defined = new Set([...Object.keys(flat), ...[...css.matchAll(/--hui-([a-z0-9-]+)\s*:/g)].map((m) => m[1])])
  const read = new Set([...css.matchAll(/var\(--hui-([a-z0-9-]+)/g)].map((m) => m[1]!))
  const missing = [...read].filter((key) => !defined.has(key)).sort()
  if (missing.length) fail(`undefined tokens: ${missing.join(', ')} (add them to ui/base/src/theme.yaml)`)
}
