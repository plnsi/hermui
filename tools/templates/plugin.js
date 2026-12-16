{{# The plugin code every UI shares. tools/build.ts fills in the {{placeholders}} and writes ui/<ui>/desktop/plugin.js. }}
// {{label}} for Hermes desktop. MIT License, Copyright (c) {{year}} {{author}}. Icon licenses: LICENSES/.
//
// This file is the whole theme. It registers one set of colors and adds one stylesheet, and that is all:
// no network requests, no file access, nothing stored. The code comes first, then the colors, then the CSS.
import { THEMES_AREA, requestTheme } from '@hermes/plugin-sdk'

const ID = {{id_js}}

// An installed CLI skin wins over a plugin theme of the same name, and gives Light and Dark the same colors.
// So the theme has its own name (the skin's, plus -desktop), and picking the skin (or an accent copy of it)
// switches to the theme.
const SKIN = new RegExp(`^${ID}(-accent-[0-9a-f]{6})?$`)

function followSkin(ctx) {
  const root = document.documentElement
  const follow = () => {
    if (SKIN.test(root.dataset.hermesTheme ?? '')) requestTheme(THEME.name)
  }
  const observer = new MutationObserver(follow)
  observer.observe(root, { attributes: true, attributeFilter: ['data-hermes-theme'] })
  ctx.onDispose(() => observer.disconnect())
  follow()
}

function addStyles(ctx) {
  document.getElementById(ID)?.remove()
  const style = document.createElement('style')
  style.id = ID
  style.textContent = CSS
  document.head.append(style)
  ctx.onDispose(() => style.remove())
  // Rewriting the same value makes Hermes re-read theme colors in canvases and previews.
  const { dataset } = document.documentElement
  if (dataset.hermesTheme) dataset.hermesTheme = dataset.hermesTheme
}

export default {
  id: ID,
  name: {{label_js}},
  description: {{description_js}},
  register(ctx) {
    ctx.register({ id: 'theme', area: THEMES_AREA, data: THEME })
    addStyles(ctx)
    followSkin(ctx)
  }
}

// ───── Colors: light, then dark ─────

const THEME = {{theme_js}}

// ───── Styles: plain CSS, ending with the icons as inline SVGs ─────

const CSS = {{css_js}}
