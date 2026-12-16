// The CLI and TUI skin, made from a theme, and the desktop palette made from the skin.
import { fail } from './project.ts'
import { type Theme, resolve, tokens } from './theme.ts'

// The skin's keys, in the order Hermes' own skins use, with the token each one takes. An empty pair
// starts a new group in the file. Tokens not in the theme's CSS come from its `terminal:` section.
export const SKIN_KEYS: [key: string, token: string][] = [
  ['background', 'canvas'], ['ui_text', 'ink'], ['banner_text', 'ink'], ['banner_title', 'ink'],
  ['banner_dim', 'muted'], ['ui_label', 'muted'], ['', ''],
  ['ui_border', 'hairline'], ['banner_border', 'hairline'], ['session_border', 'hairline'], ['', ''],
  ['ui_accent', 'accent'], ['banner_accent', 'accent'], ['banner_title_accent', 'accent'], ['', ''],
  ['ui_ok', 'ok'], ['ui_warn', 'warn'], ['ui_error', 'error'], ['', ''],
  ['prompt', 'ink'], ['input_rule', 'accent'], ['response_border', 'accent'], ['status_bar_bg', 'rail'],
  ['status_bar_text', 'ink'], ['status_bar_strong', 'ink'], ['status_bar_dim', 'muted'],
  ['status_bar_good', 'ok'], ['status_bar_warn', 'warn'], ['status_bar_bad', 'error'],
  ['status_bar_critical', 'critical'], ['session_label', 'accent'], ['completion_menu_bg', 'menu'],
  ['completion_menu_current_bg', 'menu-current'], ['selection_bg', 'selection'], ['shell_dollar', 'ok'],
  ['voice_status_bg', 'menu'],
]

export function colors(theme: Theme, dark: boolean): Record<string, string> {
  const flat = { ...tokens(theme), ...theme.terminal }
  const out: Record<string, string> = {}
  for (const [key, token] of SKIN_KEYS) {
    if (!key) continue
    const value = resolve(flat, token, dark)
    if (!/^#[0-9a-fA-F]{6}$/.test(value)) fail(`skin ${key}: the terminal needs a 6-digit hex, got '${value}'`)
    out[key] = value
  }
  return out
}

export function yaml(theme: Theme, name: string, label: string, description: string): string {
  const block = (dark: boolean) => {
    const c = colors(theme, dark)
    return SKIN_KEYS.map(([key]) => (key ? `  ${key}: "${c[key]}"\n` : '\n')).join('')
  }
  const term = theme.terminal!
  return (
    `# ${label} for the Hermes CLI and TUI.\n` +
    '#\n' +
    '# `colors` is the dark palette; the TUI uses `light_colors` on a light terminal.\n' +
    '#\n' +
    `# Install:  cp skins/${name}.yaml ~/.hermes/skins/ && hermes skin use ${name}\n` +
    '# Revert:   hermes skin use default\n\n' +
    `name: ${name}\n` +
    `description: ${description.replace(/\.+$/, '')}\n\n` +
    `colors:\n${block(true)}\n` +
    `light_colors:\n${block(false)}\n` +
    'branding:\n' +
    `  prompt_symbol: "${term['prompt-symbol']}"\n\n` +
    `tool_prefix: "${term['tool-prefix']}"\n`
  )
}

/** Round half to even (the palettes were first built that way, so a tie keeps its old value). */
function roundEven(x: number): number {
  const r = Math.round(x)
  return Math.abs(x % 1) === 0.5 ? 2 * Math.round(x / 2) : r
}

function mix(a: string, b: string, t: number): string {
  const channel = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16)
  return '#' + [1, 3, 5].map((i) => roundEven(channel(a, i) * (1 - t) + channel(b, i) * t).toString(16).padStart(2, '0')).join('')
}

/** The skin's colours as Hermes' DesktopThemeColors, with the ratios of its own converter
 * (apps/desktop/src/themes/skin.ts). */
export function desktopPalette(theme: Theme, dark: boolean): Record<string, string> {
  const all = colors(theme, dark)
  const c = (key: string) => all[key]!
  const [bg, ink, accent, border] = [c('background'), c('ui_text'), c('ui_accent'), c('ui_border')]
  const onAccent = dark ? '#161616' : '#ffffff'
  const sidebar = dark ? mix(bg, ink, 0.02) : c('status_bar_bg')
  return {
    background: bg, foreground: ink,
    card: mix(bg, ink, dark ? 0.04 : 0.025), cardForeground: ink,
    muted: mix(bg, ink, dark ? 0.06 : 0.04), mutedForeground: c('banner_dim'),
    popover: dark ? mix(bg, ink, 0.08) : bg, popoverForeground: ink,
    primary: accent, primaryForeground: onAccent,
    secondary: mix(accent, bg, dark ? 0.72 : 0.86), secondaryForeground: ink,
    accent: mix(accent, bg, dark ? 0.82 : 0.88), accentForeground: ink,
    border, input: c('completion_menu_bg'), ring: accent,
    midground: accent, midgroundForeground: onAccent, composerRing: accent,
    destructive: c('ui_error'), destructiveForeground: onAccent,
    sidebarBackground: sidebar, sidebarBorder: border,
    userBubble: mix(bg, accent, dark ? 0.18 : 0.12), userBubbleBorder: border,
  }
}
