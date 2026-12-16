// Icons as CSS: each of Hermes' glyphs is hidden and its Lucide twin painted over it with a mask, so no
// React-managed DOM is touched and currentColor keeps working. The tables (which glyph replaces which) are
// ui/base/src/icons.ts, updated by a UI's own src/icons.ts.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { BASE, LUCIDE, TOOLS } from './project.ts'

const PIXEL = "svg[data-icon-set='pixel']"

/** [ancestor, icon suffix, lucide name] */
export type Nav = [within: string, suffix: string, lucide: string]
/** [ancestor, pixel icon, stroke, body]: body is SVG markup, a Lucide name, or null for the icon's MAP glyph. */
export type Chat = [within: string, pixel: string, stroke: string, body: string | null]
/** [svg selector, lucide name] */
export type Raw = [selector: string, lucide: string]

export interface IconTables {
  STROKE: string
  MAP: Record<string, string>
  FILLED: Set<string>
  NAV: Nav[]
  HEAD_STROKE: string
  HEAD: Record<string, string | null>
  CHAT: Chat[]
  RAW: Raw[]
  FONT: Record<string, string>
  GITHUB: string
}

const isPlain = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && Object.getPrototypeOf(value) === Object.prototype

/** The base's icon tables, then the UI's src/icons.ts if it has one. In the UI's file, objects and sets
 * merge into the base's and anything else replaces it; it can import the base's tables to extend a list:
 * `export const RAW = [...BASE.RAW, ...]`. */
export async function loadTables(ui: string): Promise<IconTables> {
  const load = async (path: string) => ({ ...(await import(pathToFileURL(path).href)) }) as Record<string, unknown>
  const tables = await load(join(BASE, 'src/icons.ts'))
  const own = join(ui, 'src/icons.ts')
  if (ui === BASE || !existsSync(own)) return tables as unknown as IconTables
  const overrides = await load(own)
  for (const [name, value] of Object.entries(overrides)) {
    if (!/^[A-Z][A-Z0-9_]*$/.test(name) || name === 'BASE') continue
    const current = tables[name]
    if (isPlain(value) && isPlain(current)) tables[name] = { ...current, ...value }
    else if (value instanceof Set && current instanceof Set) tables[name] = new Set([...current, ...value])
    else tables[name] = value
  }
  return tables as unknown as IconTables
}

export function pixelNames(): string[] {
  return readFileSync(join(TOOLS, 'pixel-names.txt'), 'utf8').split(/\s+/).filter(Boolean)
}

/** The shapes inside a Lucide icon, without the <svg> around them. */
function lucide(name: string): string {
  const svg = readFileSync(join(LUCIDE, `${name}.svg`), 'utf8')
  const inner = svg.slice(svg.indexOf('>', svg.indexOf('<svg')) + 1, svg.lastIndexOf('</svg>'))
  return inner.replace(/\s*\n\s*/g, '').replaceAll(' />', '/>')
}

/** Percent-encode everything but letters, digits and the few characters a data URL can keep as they are. */
function quote(text: string): string {
  const encoder = new TextEncoder()
  let out = ''
  for (const ch of text) {
    if (/[A-Za-z0-9_.~\-/:=' ,]/.test(ch)) out += ch
    else for (const byte of encoder.encode(ch)) out += '%' + byte.toString(16).toUpperCase().padStart(2, '0')
  }
  return out
}

const url = (svg: string) => `url("data:image/svg+xml,${quote(svg)}")`

function mask(image: string, important = ''): string {
  const value = `${image} center/100% 100% no-repeat${important}`
  return `-webkit-mask:${value};mask:${value}`
}

/** The icon rules for one UI, scoped to its plugin name. */
export function css(tables: IconTables, scope: string, names: string[]): string {
  const glyph = (body: string, filled = false, stroke?: string) =>
    url(
      (`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='${filled ? '#000' : 'none'}' stroke='#000' ` +
        `stroke-width='${stroke || tables.STROKE}' stroke-linecap='round' stroke-linejoin='round'>` +
        `${body}</svg>`).replaceAll('"', "'"),
    )

  const pixelGlyph = (name: string) =>
    name === 'github'
      ? url(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1.5 -1.5 27 27'><path d='${tables.GITHUB}'/></svg>`)
      : glyph(lucide(tables.MAP[name] ?? name), tables.FILLED.has(name))

  /** A HEAD or CHAT body as shapes: markup as written, a Lucide name, or the icon's usual glyph. */
  const drawn = (pixel: string, body: string | null) =>
    body && body.startsWith('<') ? body : lucide(body || (tables.MAP[pixel] ?? pixel))

  // :where() adds no specificity, so a UI's own rules can still override an icon.
  const portal = `:root[data-shell='portal']:where([data-hermes-theme^='${scope}'])`
  const icon = (selector: string, image: string) => `${portal} ${selector}{--hermui-icon:${image}}`

  const every = `${portal} ${PIXEL}:is(` + names.map((n) => `[data-pixel-icon='${n}']`).join(',') + ')'
  const outside = tables.RAW.map(([selector]) => selector).join(',')
  const unsized = tables.RAW.map(([selector]) => selector).filter((s) => s.startsWith('svg:has(')).join(',')
  return [
    '/* ───── Icons: Lucide over the pixel set ───── */',
    `${every}{background-color:currentColor;${mask('var(--hermui-icon)')};shape-rendering:auto;overflow:visible}`,
    `${every}>*{visibility:hidden}`,
    ...names.map((n) => icon(`${PIXEL}[data-pixel-icon='${n}']`, pixelGlyph(n))),
    // New chat is a pencil on a square, not the stock message glyph.
    icon(`${PIXEL}[data-pixel-icon].portal-new-session-icon`, glyph(lucide('square-pen'))),
    ...Object.entries(tables.HEAD).map(([px, body]) =>
      icon(`.portal-sidebar-head ${PIXEL}[data-pixel-icon='${px}']`, glyph(drawn(px, body), false, tables.HEAD_STROKE)),
    ),
    // After the rules above: some of these only tie with them on specificity.
    ...tables.NAV.map(([within, suffix, name]) => icon(`${within} ${PIXEL}${suffix}`, glyph(lucide(name)))),
    ...tables.CHAT.map(([within, px, stroke, body]) =>
      icon(`${within} ${PIXEL}[data-pixel-icon='${px}']`, glyph(drawn(px, body), false, stroke)),
    ),
    '/* Line icons from outside the pixel set. */',
    ...tables.RAW.map(
      ([selector, name]) =>
        `:root[data-shell='portal'][data-hermes-theme^='${scope}'] ${selector}` +
        `{background-color:currentColor;${mask(glyph(lucide(name)))}}`,
    ),
    `${portal} :is(${outside})>*{visibility:hidden}`,
    `${portal} :is(${unsized}){width:1rem;height:1rem}`,
    ...Object.entries(tables.FONT).map(
      ([codicon, name]) =>
        `${portal} i.codicon-${codicon}::before{content:"";display:block;width:1em;height:1em;` +
        `background-color:currentColor;${mask(glyph(lucide(name)))}}`,
    ),
    '/* Masked spans rather than icons: the Agents robot, and the toggle ending the status bar. */',
    `${portal} .portal-rail-robot{${mask(glyph(lucide('bot')), ' !important')}}`,
    `${portal} [data-slot='portal-status-bar'] [data-slot='portal-status-bar-toggle']>span` +
      `{${mask(glyph(lucide('panel-bottom')))}}`,
  ].join('\n')
}
