// Filling the files in tools/templates/.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { TEMPLATES, fail } from './project.ts'

/** tools/templates/<template> with each {{key}} replaced, in one pass, so a value that itself contains
 * braces (CSS, JSON) is never read as a placeholder. Lines that are wholly `{{# ... }}` are notes about
 * the template and are dropped. An unknown key is an error, not a blank. */
export function fill(template: string, values: Record<string, string>): string {
  const text = readFileSync(join(TEMPLATES, template), 'utf8').replace(/^\{\{#.*\}\}\n/gm, '')
  return text.replace(/\{\{(\w+)\}\}/g, (_match, key: string) => {
    if (!(key in values)) fail(`tools/templates/${template}: no value for {{${key}}}`)
    return values[key]!
  })
}

/** Text as a JS template literal, which keeps the built file readable line by line. */
export function jsTemplateLiteral(text: string): string {
  return '`' + text.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${') + '`'
}

/** JSON with every non-ASCII character escaped, so the built file is plain ASCII. */
export function json(value: unknown, indent?: number): string {
  return JSON.stringify(value, null, indent).replace(
    /[\u007f-￿]/g,
    (ch) => '\\u' + ch.charCodeAt(0).toString(16).padStart(4, '0'),
  )
}
