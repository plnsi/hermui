// HermUI Flint for Hermes desktop. MIT License, Copyright (c) 2026 plnsi. Icon licenses: LICENSES/.
//
// This file is the whole theme. It registers one set of colors and adds one stylesheet, and that is all:
// no network requests, no file access, nothing stored. The code comes first, then the colors, then the CSS.
import { THEMES_AREA, requestTheme } from '@hermes/plugin-sdk'

const ID = "hermui-flint"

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
  name: "HermUI Flint",
  description: "Dark, rounded Hermes theme inspired by Grok.",
  register(ctx) {
    ctx.register({ id: 'theme', area: THEMES_AREA, data: THEME })
    addStyles(ctx)
    followSkin(ctx)
  }
}

// ───── Colors: light, then dark ─────

const THEME = {
  "name": "hermui-flint-desktop",
  "label": "HermUI Flint",
  "description": "Dark, rounded Hermes theme inspired by Grok",
  "colors": {
    "background": "#ffffff",
    "foreground": "#141414",
    "card": "#f9f9f9",
    "cardForeground": "#141414",
    "muted": "#f6f6f6",
    "mutedForeground": "#6b6b6b",
    "popover": "#ffffff",
    "popoverForeground": "#141414",
    "primary": "#b8460f",
    "primaryForeground": "#ffffff",
    "secondary": "#f5e5dd",
    "secondaryForeground": "#141414",
    "accent": "#f6e9e2",
    "accentForeground": "#141414",
    "border": "#ececec",
    "input": "#f2f2f2",
    "ring": "#b8460f",
    "midground": "#b8460f",
    "midgroundForeground": "#ffffff",
    "composerRing": "#b8460f",
    "destructive": "#c42b1c",
    "destructiveForeground": "#ffffff",
    "sidebarBackground": "#f6f6f6",
    "sidebarBorder": "#ececec",
    "userBubble": "#f6e9e2",
    "userBubbleBorder": "#ececec"
  },
  "darkColors": {
    "background": "#121212",
    "foreground": "#ededed",
    "card": "#1b1b1b",
    "cardForeground": "#ededed",
    "muted": "#1f1f1f",
    "mutedForeground": "#9a9a9a",
    "popover": "#242424",
    "popoverForeground": "#ededed",
    "primary": "#e0601f",
    "primaryForeground": "#161616",
    "secondary": "#4c2816",
    "secondaryForeground": "#ededed",
    "accent": "#372014",
    "accentForeground": "#ededed",
    "border": "#1a1a1a",
    "input": "#1f1f1f",
    "ring": "#e0601f",
    "midground": "#e0601f",
    "midgroundForeground": "#161616",
    "composerRing": "#e0601f",
    "destructive": "#ff5a4e",
    "destructiveForeground": "#161616",
    "sidebarBackground": "#161616",
    "sidebarBorder": "#1a1a1a",
    "userBubble": "#372014",
    "userBubbleBorder": "#1a1a1a"
  }
}

// ───── Styles: plain CSS, ending with the icons as inline SVGs ─────

const CSS = `/* ───── Tokens (dark, and values shared by both modes; then light) ───── */
:root:where([data-hermes-theme^='hermui-flint']) {
  --hui-sans: -apple-system, BlinkMacSystemFont, Inter, ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif;
  --hui-font-title: var(--hui-sans);
  --hui-text: 0.875rem;
  --hui-text-small: 0.8125rem;
  --hui-text-tiny: 0.75rem;
  --hui-chat-text: 0.9375rem;
  --hui-chat-line: 1.375rem;
  --hui-paragraph-gap: 0.75rem;
  --hui-rail: #0e0e0e;
  --hui-sidebar: var(--hui-rail);
  --hui-canvas: #121212;
  --hui-column: 48rem;
  --hui-prose: 100%;
  --hui-bar-height: 3.5rem;
  --hui-header-rule: transparent;
  --hui-ink: #ededed;
  --hui-ink-strong: #ffffff;
  --hui-ink-soft: #d6d6d6;
  --hui-on-ink: #121212;
  --hui-muted: #9a9a9a;
  --hui-pill-ink: #9a9a9a;
  --hui-ink-faint: #5c5c5c;
  --hui-link: #6aa7f5;
  --hui-online: #2fbf6b;
  --hui-online-ink: #4ade80;
  --hui-accent-ink: var(--portal-raw-accent-ink-dark);
  --hui-sidebar-ink: #ededed;
  --hui-nav-count: #5c5c5c;
  --hui-meta-active: #c4c4c4;
  --hui-welcome-ink: #d6d6d6;
  --hui-raised: #1f1f1f;
  --hui-field: #1f1f1f;
  --hui-hairline: #1a1a1a;
  --hui-divider: #1a1a1a;
  --hui-row-selected: #202020;
  --hui-drawer-card: #1f1f1f;
  --hui-elevated: #121212;
  --hui-elevated-card: #1f1f1f;
  --hui-elevated-field: #2a2a2a;
  --hui-tile-hover: #1f1f1f;
  --hui-rim: #323232;
  --hui-rim-width: 0.5px;
  --hui-radius-control: 8px;
  --hui-radius-row: 8px;
  --hui-radius-card: 16px;
  --hui-control-size: 2rem;
  --hui-icon-size: 1.0625rem;
  --hui-icon-size-small: 0.875rem;
  --hui-veil: 255 255 255;
  --hui-hover: rgb(var(--hui-veil) / 0.06);
  --hui-hover-soft: rgb(var(--hui-veil) / 0.04);
  --hui-pressed: rgb(var(--hui-veil) / 0.1);
  --hui-control: #1f1f1f;
  --hui-control-hover: #2a2a2a;
  --hui-control-pressed: #343434;
  --hui-picked: #2e2e2e;
  --hui-track: #1f1f1f;
  --hui-track-picked: #2e2e2e;
  --hui-segment-picked: #2c2c2c;
  --hui-chip-hover: #2e2e2e;
  --hui-tab: #1f1f1f;
  --hui-tab-rim: transparent;
  --hui-switch-on: var(--portal-raw-accent);
  --hui-switch-off: #3a3a3a;
  --hui-switch-knob: #ffffff;
  --hui-switch-knob-on: #ffffff;
  --hui-float: #1f1f1f;
  --hui-float-rim: var(--hui-rim);
  --hui-float-hover: #2a2a2a;
  --hui-swatch-blue: #1784fc;
  --hui-swatch-violet: #905afb;
  --hui-swatch-pink: #fb3598;
  --hui-swatch-red: #fb2c3f;
  --hui-swatch-orange: #fa670f;
  --hui-swatch-yellow: #ffd400;
  --hui-swatch-green: #14c370;
  --hui-swatch-cyan: #13b9a4;
  --hui-bubble: var(--portal-raw-accent);
  --hui-bubble-ink: var(--portal-raw-accent-on);
  --hui-radius-bubble: 18px;
  --hui-bubble-pad-x: 0.875rem;
  --hui-bubble-pad-y: 0.4375rem;
  --hui-composer: #1f1f1f;
  --hui-composer-rim: var(--hui-rim);
  --hui-composer-pad: 6px;
  --hui-composer-shadow: none;
  --hui-radius-composer: 22px;
  --hui-send: var(--portal-raw-accent);
  --hui-send-ink: var(--portal-raw-accent-on);
  --hui-radius-send: 999px;
  --hui-tray: var(--hui-raised);
  --hui-tray-rim: var(--hui-rim);
  --hui-tray-inset: 0.75rem;
  --hui-radius-tray: 14px;
  --hui-floating: #1f1f1f;
  --hui-floating-hover: #2b2b2b;
  --hui-menu-rim: var(--hui-rim);
  --hui-radius-menu: 12px;
  --hui-shadow-menu: 0 12px 32px light-dark(rgb(0 0 0 / 0.12), rgb(0 0 0 / 0.6));
  --hui-tooltip: #1f1f1f;
  --hui-tooltip-rim: #2c2c2c;
  --hui-tooltip-ink: #ededed;
  --hui-ink-rgb: 237 237 237;
  --hui-canvas-light: #ffffff;
  --hui-canvas-dark: #121212;
}
:root:where([data-hermes-theme^='hermui-flint']):not(.dark) {
  --hui-rail: #f6f6f6;
  --hui-canvas: #ffffff;
  --hui-ink: #141414;
  --hui-ink-strong: #000000;
  --hui-ink-soft: #2e2e2e;
  --hui-on-ink: #ffffff;
  --hui-muted: #6b6b6b;
  --hui-pill-ink: #6b6b6b;
  --hui-ink-faint: #a8a8a8;
  --hui-link: #1d64c9;
  --hui-online: #16a34a;
  --hui-online-ink: #15803d;
  --hui-accent-ink: var(--portal-raw-accent-ink-light);
  --hui-sidebar-ink: #141414;
  --hui-nav-count: #9a9a9a;
  --hui-meta-active: #2e2e2e;
  --hui-welcome-ink: #2e2e2e;
  --hui-raised: #f2f2f2;
  --hui-field: #f2f2f2;
  --hui-hairline: #ececec;
  --hui-divider: #f0f0f0;
  --hui-row-selected: #ececec;
  --hui-drawer-card: #f2f2f2;
  --hui-elevated: #ffffff;
  --hui-elevated-card: #f4f4f4;
  --hui-elevated-field: #ebebeb;
  --hui-tile-hover: #f2f2f2;
  --hui-rim: #e2e2e2;
  --hui-veil: 0 0 0;
  --hui-hover: rgb(var(--hui-veil) / 0.05);
  --hui-hover-soft: rgb(var(--hui-veil) / 0.035);
  --hui-pressed: rgb(var(--hui-veil) / 0.08);
  --hui-control: #ececec;
  --hui-control-hover: #e2e2e2;
  --hui-control-pressed: #d6d6d6;
  --hui-picked: #ffffff;
  --hui-track: #ececec;
  --hui-track-picked: #ffffff;
  --hui-segment-picked: #ffffff;
  --hui-chip-hover: #e2e2e2;
  --hui-tab: #ececec;
  --hui-switch-off: #d6d6d6;
  --hui-float: #ffffff;
  --hui-float-hover: #f2f2f2;
  --hui-composer: #f2f2f2;
  --hui-floating: #ffffff;
  --hui-floating-hover: #f0f0f0;
  --hui-ink-rgb: 20 20 20;
}

/* The base every HermUI UI starts from. A UI's theme.yaml sets the --hui-* tokens this file reads,
   and its own styles.css adds rules after it.

   Every rule is scoped to [data-hermes-theme^='hermui-flint']: the build rewrites that to the UI's own name
   (hermui-clay, ...), so other themes are never touched. --hui-* are HermUI's tokens (see
   base/src/theme.yaml for each one); --portal-* and --dt-* belong to Hermes. */

/* ───── Classic shell + shared ───── */
:root:where([data-hermes-theme^='hermui-flint']) {
  --dt-font-sans: var(--hui-sans) !important;
  --theme-sidebar-seed: light-dark(#f2f2f2, #0e0e0e) !important;
  --dt-user-bubble: var(--hui-bubble) !important;
  --dt-user-bubble-border: transparent !important;
  -webkit-font-smoothing: antialiased;
  /* Pane sashes (the draggable seams between panels): the seam's own 1px divider, lit on
     hover in the accent Send is filled with (--ui-accent is the paler ink step; the classic shell has
     only that). Hermes lays a 4px band of accent mixed 18% with the stroke over it, which
     reads as a faded orange smear. */
  --vscode-sash-hover-size: 1px;
  --ui-sash-hover-border: var(--portal-raw-accent, var(--ui-accent));
}

/* ───── Portal (redesign) shell: tokens ───── */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  /* Type: one face everywhere (SF Pro on macOS), no Oswald, no mono labels. */
  --portal-font-display: var(--dt-font-chosen, var(--hui-sans));
  --portal-font-body: var(--dt-font-chosen, var(--hui-sans));
  --portal-font-signal: var(--dt-font-chosen, var(--hui-sans));
  --portal-weight-display: 500;
  --portal-weight-light: 400;
  --portal-weight-regular: 400;
  --portal-weight-medium: 500;
  --portal-weight-semibold: 600;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --portal-tracking-title: -0.02em;
  --portal-tracking-overview: -0.02em;
  --portal-tracking-display: -0.02em;
  --portal-tracking-ui: 0;
  --portal-tracking-chip: 0;
  --portal-tracking-caption: 0;
  --portal-type-display-xl-size: 1.625rem;
  --portal-type-display-lg-size: 1.25rem;
  --portal-type-display-md-size: 1.5rem;
  --portal-type-display-sm-size: 1.0625rem;
  --portal-settings-h1-line: 2rem;
  --portal-type-section-size: var(--hui-text);
  --portal-type-body-size: var(--hui-text);
  --portal-type-ui-size: var(--hui-text);
  --portal-type-meta-size: var(--hui-text-small);
  --portal-type-micro-size: var(--hui-text-tiny);
  --portal-type-caption-size: var(--hui-text-small);
  --portal-type-chip-size: var(--hui-text-tiny);

  /* Shape: 8px for anything you click, 12px for cards. */
  --radius-scalar: 1;
  --portal-radius-chip: 999px;
  --portal-radius-control: var(--hui-radius-control);
  --portal-radius-card: var(--hui-radius-card);
  --portal-radius-surface: var(--hui-radius-card);
  --portal-radius-floating: var(--hui-radius-menu);
  --portal-radius-panel: var(--hui-radius-card);
  --portal-radius-composer: var(--hui-radius-composer);
  --portal-radius-composer-control: var(--hui-radius-control);
  --portal-conversation-turn-gap: 2.375rem;
  --portal-radius-frame: var(--hui-radius-card);
  --portal-radius-settings-card: var(--hui-radius-card);
  --portal-radius-settings-link: var(--hui-radius-card);
  --portal-radius-settings-nav-row: var(--hui-radius-row);
  --portal-focus-ring-width: 2px;

  /* Flat: no frame glow, soft floating shadow. */
  --portal-shadow-workspace: none;
  --portal-shadow-workspace-highlight: none;
  --portal-shadow-floating: var(--hui-shadow-menu);
  --portal-shadow-settings-link: none;

  /* Surfaces. */
  --portal-skin-window: var(--hui-rail);
  --portal-surface-canvas: var(--hui-rail);
  --portal-sidebar-background: var(--hui-sidebar);
  --portal-page-sidebar-background: var(--hui-sidebar);
  --portal-surface-stage: var(--hui-canvas);
  --portal-page-background: var(--hui-canvas);
  --portal-surface-stage-veil: var(--hui-canvas);
  --portal-surface-stage-veil-conversation: var(--hui-canvas);
  --portal-composer-fill: var(--hui-composer);
  --portal-composer-cta-fill: var(--hui-control);
  --portal-composer-cta-ink: var(--hui-ink);
  --portal-surface-card: var(--hui-raised);
  --portal-settings-card: var(--hui-raised);
  --portal-surface-collection: var(--hui-raised);
  --portal-welcome-card: var(--hui-raised);
  --portal-surface-elevated: var(--hui-elevated);
  /* Menus sit a step above the page, and their active row is a clear grey step, not a hint. */
  --portal-surface-floating: var(--hui-floating);
  --portal-surface-floating-hover: var(--hui-floating-hover);
  --portal-raw-elevated-dark: var(--hui-elevated);
  --portal-raw-floating-dark: var(--hui-floating);
  /* Settings' Color mode and Sidebar view pictures: the two chat canvases, not Hermes' navy. */
  --portal-raw-thumb-canvas-light: var(--hui-canvas-light);
  --portal-raw-thumb-canvas-dark: var(--hui-canvas-dark);
  --portal-raw-thumb-dark-preview: var(--hui-canvas-dark);
  --hui-menu-rule: var(--hui-pressed);

  /* Controls and quiet ink. */
  --portal-surface-control: var(--hui-control);
  --portal-surface-control-hover: var(--hui-control-hover);
  --portal-surface-control-pressed: var(--hui-control-pressed);
  --portal-surface-field: var(--hui-field);
  --portal-surface-select: var(--hui-control);
  --portal-surface-row-hover: var(--hui-hover-soft);
  --portal-text-tertiary: var(--hui-muted);
  --portal-text-quaternary: var(--hui-muted);
  --portal-status-online: var(--hui-online);
  --portal-badge-ok-fill: rgb(56 174 100 / 0.16);
  --portal-badge-ok-ink: var(--hui-online-ink);

  /* Hairlines: barely there. */
  --portal-stroke-hairline: var(--hui-hairline);
  --portal-stroke-edge: var(--hui-hairline);
  --portal-stroke-divider: var(--hui-divider);
  --portal-stroke-field: transparent;
  --portal-stroke-control: rgb(var(--hui-veil) / 0.10);
  --portal-stroke-strong: rgb(var(--hui-veil) / 0.16);
  --portal-stroke-floating-menu: var(--hui-menu-rim);
  --portal-settings-divider: var(--hui-divider);

  /* The eight theme colours (the swatch-* tokens), in place of Hermes' neon set. Its swatches,
     accents and agent orb tints all read these. -ink-dark is the lighter step; yellow and cyan are
     their own. */
  --portal-raw-blue: var(--hui-swatch-blue);
  --portal-raw-violet: var(--hui-swatch-violet);
  --portal-raw-pink: var(--hui-swatch-pink);
  --portal-raw-red: var(--hui-swatch-red);
  --portal-raw-orange-deep: var(--hui-swatch-orange);
  --portal-raw-yellow: var(--hui-swatch-yellow);
  --portal-raw-green: var(--hui-swatch-green);
  --portal-raw-cyan: var(--hui-swatch-cyan);
  --portal-raw-blue-ink-dark: color-mix(in srgb, var(--portal-raw-blue) 80%, #fff);
  --portal-raw-violet-ink-dark: color-mix(in srgb, var(--portal-raw-violet) 80%, #fff);
  --portal-raw-pink-ink-dark: color-mix(in srgb, var(--portal-raw-pink) 80%, #fff);
  --portal-raw-red-ink-dark: color-mix(in srgb, var(--portal-raw-red) 80%, #fff);
  --portal-raw-orange-ink-dark: color-mix(in srgb, var(--portal-raw-orange-deep) 80%, #fff);
  --portal-raw-green-ink-dark: color-mix(in srgb, var(--portal-raw-green) 80%, #fff);

  /* The person's colour: the swatch picked in Settings › Appearance (data-portal-accent; blue when
     unset). Hermes' --portal-raw-accent* carry it, so only -on is set here. The raw accent is the
     fill, -on the ink on it, -ink-dark the lighter step for thin marks on dark. These seeds replace
     the skin's own accent, which Hermes writes inline, hence !important; the mixes are Hermes' ratios. */
  --portal-raw-accent-on: #ffffff; /* white on every swatch, Send's icon included */
  --theme-primary: var(--hui-accent-ink) !important;
  --theme-midground: var(--hui-accent-ink) !important;
  --theme-warm: var(--hui-accent-ink) !important;
  --theme-secondary: color-mix(in oklab, var(--hui-accent-ink) 28%, var(--hui-canvas)) !important;
  --theme-accent-soft: color-mix(in oklab, var(--hui-accent-ink) 18%, var(--hui-canvas)) !important;
  --theme-bubble-seed: color-mix(in oklab, var(--hui-accent-ink) 18%, var(--hui-canvas)) !important;
  --dt-ring: var(--hui-accent-ink) !important;
  --dt-composer-ring: var(--hui-accent-ink) !important;
  --dt-midground-foreground: var(--hui-on-ink) !important;

  /* Brand roles: neutral, so primary buttons, checks, counts and focus rings are ink. */
  --dt-primary: var(--hui-ink) !important;
  --dt-primary-foreground: var(--hui-on-ink) !important;
  --dt-primary-solid: var(--hui-ink) !important;
  --dt-primary-solid-foreground: var(--hui-on-ink) !important;
  --portal-surface-brand-selected: var(--hui-control);
  --portal-surface-selected: var(--hui-control);
  --portal-surface-brand: var(--hui-ink);
  --portal-text-on-brand: var(--hui-on-ink);
  --portal-text-brand: var(--hui-ink);
  --portal-raw-brand-8: rgb(var(--hui-ink-rgb) / 0.08);
  --portal-raw-brand-10: rgb(var(--hui-ink-rgb) / 0.10);
  --portal-raw-brand-12: rgb(var(--hui-ink-rgb) / 0.12);
  --portal-raw-brand-25: rgb(var(--hui-ink-rgb) / 0.25);
  --portal-raw-brand-60: rgb(var(--hui-ink-rgb) / 0.60);

  /* Sidebar: section labels, no boxed machine cards, roomy two-line agent rows. */
  --portal-sidebar-wordmark-size: 1.25rem;
  --portal-sidebar-wordmark-line: 1.75rem;
  --portal-sidebar-wordmark-tracking: -0.02em;
  --portal-sidebar-caption-tracking: 0;
  --portal-sidebar-row-weight: 400;
  --portal-sidebar-row-hover-rule: transparent;
  --portal-sidebar-card: var(--hui-raised);
  --portal-sidebar-machine-fill: transparent;
  /* The card is transparent, so what shows is the heading's hover/press fill: a row, not a card. */
  --portal-sidebar-machine-radius: var(--portal-sidebar-row-radius);
  --portal-sidebar-agent-shadow: none;
  --portal-sidebar-agent-fill: transparent;
  --portal-sidebar-agent-rule: transparent;
  --portal-sidebar-agent-rule-open: transparent;
  --portal-sidebar-agent-texture-opacity: 0;
  --portal-sidebar-popover-radius: 14px;

  /* Grain off. */
  --artwork-panel-noise: linear-gradient(transparent);
  --artwork-stage-noise: linear-gradient(transparent);
}

/* Light: the softened colours are too pale for thin marks on white, so those darken instead. The
   swatches and orbs keep the same colours as in dark. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint']:not(.dark) {
  --portal-raw-accent-ink-light: color-mix(in srgb, var(--portal-raw-accent) 65%, #000);
  --portal-pr-merged-ink: color-mix(in srgb, var(--portal-raw-violet) 65%, #000);
  --portal-orb-mask-yellow: var(--portal-raw-yellow);
  --portal-orb-mask-green: var(--portal-raw-green);
  --portal-orb-mask-cyan: var(--portal-raw-cyan);
}

/* The chat column (column), 16px inside the composer's edges. Only at the default reading
   width, so Hermes' Wide and Full settings keep working. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint']:not([data-portal-reading-width]) {
  --portal-column-conversation: var(--hui-column);
  --portal-composer-inset: 1rem;

  /* Prose wraps at 680px, 4px in. Cards, code and tables keep the full column. */
  [data-slot='aui_assistant-message-content'] .aui-md :is(p, h1, h2, h3, h4, ul, ol, blockquote):not(:is(li, blockquote, td, th) *) {
    max-width: var(--hui-prose);
    margin-inline-start: 0.25rem;
  }
  [data-slot='aui_thread-content'] :is([data-slot='aui_turn-work-summary'], [data-slot='aui_msg-footer']) { margin-inline-start: 0.25rem; }
  /* Under a tool card the live row takes the card's own inset instead. */
  :is([data-slot='aui_turn-activity'], [data-slot='aui_response-loading']):not(.sr-only, [data-tool-group] + *, [data-tool-row] + *) { margin-inline-start: 0.25rem; }
}

/* Transcript: chat-text on chat-line, paragraph-gap between paragraphs. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  :is([data-slot='aui_thread-content'], [data-room-transcript]) {
    --conversation-text-base-size: var(--hui-chat-text);
    --conversation-tool-base-size: 0.8125rem;
    --conversation-caption-base-size: 0.8125rem;
    --conversation-base-line-height: var(--hui-chat-line);
    --portal-conversation-body-size: calc(var(--hui-chat-text) * var(--chat-text-scale, 1));
    --portal-conversation-meta-size: calc(0.8125rem * var(--chat-text-scale, 1));
    --dt-line-height: 1.4;
    --paragraph-gap: var(--hui-paragraph-gap);
    --portal-conversation-fill: var(--hui-field);
    --dt-user-bubble: var(--hui-bubble);
    --portal-conversation-dash: rgb(var(--hui-veil) / 0.08);
  }

  /* ───── Portal shell: components ───── */
  /* Icon scale: icon-size everywhere, icon-size-small beside small print. Hermes picks 11 to 15px
     icon by icon, through an inline font-size (codicons) or a size class (the rest), so this
     catches both. :where() keeps it weaker than any rule below that sizes a glyph on purpose.
     Left alone: small carets, ticks inside checkboxes, spinners, and the 14px reply actions. */
  :where(svg[data-icon-set='pixel']:not(
    [data-pixel-icon^='chevron-']:is(.size-2, .size-2\\.5, .size-3, [style*='font-size: 0.5'], [style*='font-size: 0.6'], [style*='font-size: 0.7']),
    [data-slot*='checkbox'] *, [role='checkbox'] *, [role='radio'] *,
    :is([data-slot='aui_msg-actions'], [data-slot='aui_msg-footer'], [data-slot='aui_msg-reactions']) *
  )) {
    &:where(:not(.codicon)):where(.size-3\\.5, :is(button, a, [role='button'], [role='tab']) > *) { width: var(--hui-icon-size); height: var(--hui-icon-size); }
    &:where(:not(.codicon)):where(.size-3, .size-2\\.5):where(:not(button > *, a > *, [role='button'] > *)) { width: var(--hui-icon-size-small); height: var(--hui-icon-size-small); }
    &:where([style*='font-size: 0.8'], [style*='font-size: 0.9']) { font-size: 1rem !important; }
    &:where([style*='font-size: 0.7'], [style*='font-size: 0.6875']) { font-size: 0.875rem !important; }
    &:where(:is(button, a, [role='button'], [role='tab']) > [style*='font-size: 0.7'], button > [style*='font-size: 0.6']) { font-size: 1rem !important; }
    /* Inline text buttons: no box, 11-12px labels. */
    &:where([data-size='micro'] > *, [data-size='inline'] > *) { width: var(--hui-icon-size-small); height: var(--hui-icon-size-small); font-size: 0.875rem !important; }
  }
  /* @-mentions and links inside text draw their own 24-unit line icons: the icon set's stroke. */
  .ref > svg[stroke-width='2'] { stroke-width: 1.75; }
  /* Sentence case everywhere: no uppercase captions, eyebrows or chips. */
  body * { text-transform: none !important; }

  /* Your message: a quiet grey card, 12px round, 44px for one line. The fill keeps Hermes' bubble
     transparency setting. */
  .composer-human-message {
    background: color-mix(in srgb, var(--hui-bubble) var(--user-bubble-keep, 100%), transparent);
    box-shadow: none;
    color: var(--hui-bubble-ink);
    border-radius: var(--hui-radius-bubble);
    padding-block: var(--hui-bubble-pad-y);
    padding-inline-start: var(--hui-bubble-pad-x);
  }
  /* The variable, not line-height: Hermes' inner text and its four-line clamp both read it. */
  :is([data-slot='aui_user-message-root'], [data-slot='aui_edit-composer-root'], [data-room-message='user']) { --human-msg-line-height: 1.4; }
  .composer-human-message { padding-inline-end: var(--hui-bubble-pad-x); }
  .composer-human-message * { color: inherit; }
  /* No outline on hover: the border keeps its resting colour, which Hermes ties to the transparency
     setting. The inline editor keeps its own. */
  .composer-human-message:hover:not([data-slot='aui_edit-composer-root'] *) {
    border-color: color-mix(in srgb, var(--portal-stroke-control) calc(100% - var(--user-bubble-keep, 100%)), transparent);
  }
  /* Same time size as under replies. */
  [data-slot='aui_user-bubble-tail'] time[datetime] { font-size: calc(0.6875rem * var(--chat-text-scale, 1)); }

  /* Your message scrolls away with its turn instead of pinning to the top, as Hermes' own unpinned
     mode does: no clamp, no clip or fade on what passes it, and no pin buttons. Hermes still writes
     the clip while its setting says pinned, so it is neutralised here. */
  [data-slot='aui_user-message-root'] { position: relative; top: auto; }
  [data-sticky-prompt-clip] { clip-path: none; }
  .sticky-human-clamp { max-height: none; -webkit-mask-image: none !important; mask-image: none !important; }
  :is(
    [data-slot='aui_sticky-prompt-edge'],
    [data-slot='aui_user-prompt-pin'],
    [data-slot='aui_user-touch-pin'],
    [data-slot='aui_user-touch-expand']
  ) { display: none; }

  /* No timeline ticks at the transcript's edge. */
  [data-slot='thread-timeline'] { display: none; }

  /* Jump to bottom: a 36px circle with a bare arrow, 20px above the composer. The label
     stays only when it points at a pending approval. */
  [data-chat-surface] .thread-jump-button {
    bottom: max(1rem, calc(var(--composer-measured-height) + 0.25rem)) !important;
    &:not(.text-primary) {
      justify-content: center;
      width: 2.25rem;
      height: 2.25rem;
      padding: 0;
      border-color: var(--hui-float-rim);
      background: var(--hui-float);
      color: var(--hui-ink);
      &:hover { background: var(--hui-float-hover); }
      > .codicon { font-size: 1.3125rem !important; }
      > span { display: none; }
    }
  }

  /* ───── Links: one look everywhere ─────
     Link blue over a faint line, which takes the text's full colour on hover. Covers links in
     replies, links in pages, and the buttons Hermes underlines at rest. Each entry counts as one
     class (hence the :where()s), so a later rule for a single component still wins. Left out: links
     that are whole rows, and quiet grey actions (Cancel, Clear, See all). */
  :is(
    .ref:where(a):not(:where([data-variant], .no-underline, .chat-items-row, .library-row-open, .library-url, [data-slot='butterbar'] *)),
    .underline:where(a),
    [class~='hover:underline']:where(a:not(.library-url)),
    [data-variant='textStrong'],
    [data-variant='link']:not(:where([class*='text-(--ui-text-secondary)'])),
    .agent-directory-settings-link,
    .agent-capability-show-all,
    .conn-chips-clear,
    .conn-notices :where(button, a),
    .discovery-composer-sign-up,
    .discovery-status-link,
    .mp-help-link,
    .msg-quiet-link,
    .page-description-link,
    .portal-branch-fork-link,
    .portal-usage-offer-link,
    .settings-home-header-link,
    .updates-portal-link,
    .aui-error-card-toggle,
    .aui-error-details-link,
    .conn-retry
  ) {
    --ref-color: var(--hui-link);
    color: var(--hui-link);
    text-decoration: underline 1px color-mix(in srgb, currentColor 50%, transparent);
    text-underline-offset: 3px;
    text-underline-position: auto;
    transition: text-decoration-color 120ms ease-out;
    &:hover { text-decoration-color: currentColor; }
    &:not(:where(.ref:not([data-variant]))) { font-weight: 400; } /* a link in prose keeps the text's weight */
  }
  /* On an error's tint: its own ink, only the line is shared. */
  .conn-retry { color: var(--portal-text-danger); }
  :is(.aui-error-card-toggle, .aui-error-details-link) { color: var(--err-ink-muted); &:hover { color: var(--err-ink); } }
  /* Replies are plain text on the canvas (no bubble). Code sits on chips and cards. */
  :is([data-slot='aui_thread-content'], [data-room-transcript]) :is(.aui-md :not(pre) > code, [data-slot='aui_user-inline-code']) {
    padding: 1px 0.25rem;
    border-radius: 5px;
    color: var(--hui-ink);
    font-family: Menlo, var(--dt-font-mono);
  }
  :is([data-slot='aui_thread-content'], [data-room-transcript]) :is([data-slot='code-card'], [data-slot='aui_changed-files'], [data-slot='aui_artifact-card']) {
    background: var(--hui-raised);
    border-radius: var(--hui-radius-card);
  }
  [data-slot='aui_thread-content'] [data-slot='aui_turn-work-summary'] {
    --conversation-tool-font-size: var(--portal-conversation-body-size);
    --conversation-line-height: calc(var(--hui-chat-line) * var(--chat-text-scale, 1));
    --conversation-scaffold-text: var(--hui-muted);
    --disclosure-caret-rest: 1;
    opacity: 1;
  }
  [data-slot='aui_turn-work-summary'] [data-slot='disclosure-row-toggle'] { gap: 0.25rem; }
  [data-slot='aui_thread-content'] [data-slot='aui_turn-work-summary']:is(:hover, :has(:focus-visible)) { --conversation-scaffold-text: var(--hui-ink); }
  /* Background-result rows bring their own space. */
  [data-slot='aui_response-group']:not(:has([data-slot='aui_background-result'])) > [data-slot='aui_turn-work-summary'] { margin-bottom: 0.84375rem; }

  /* Working row: Hermes' arc spinner in the picked accent, then its words and the seconds in the
     same type as "Worked for 12s". */
  :is([data-slot='aui_turn-activity'], [data-slot='aui_response-loading'])[data-conversation-scaffold] {
    --conversation-tool-font-size: var(--portal-conversation-body-size);
    --conversation-line-height: calc(var(--hui-chat-line) * var(--chat-text-scale, 1));
    --conversation-scaffold-text: var(--hui-muted);
    opacity: 1;
    .aui-wait-glyph { width: var(--hui-icon-size); height: var(--hui-icon-size); color: var(--hui-accent-ink); }
    [data-slot='activity-timer'] {
      color: var(--hui-muted);
      font-size: var(--conversation-tool-font-size);
      font-variant-numeric: tabular-nums;
      letter-spacing: inherit;
      line-height: var(--conversation-line-height);
      /* Hermes gives every character an equal cell, which spaces the text out. */
      > span { width: auto; white-space: pre; }
    }
  }

  /* Reply actions: bare 14px glyphs 24px apart from the text's left edge, then the time. The
     reaction button sits outside Hermes' bar, so it leads. */
  [data-slot='aui_msg-footer'] {
    align-items: flex-start;
    > div:has(> [data-slot='aui_msg-actions']) { justify-content: flex-start; gap: 0; margin-inline-start: -0.35rem; }
    .aui-message-actions-desktop { gap: 0; }
    button:is([data-slot='aui_msg-reactions'], [data-slot='aui_msg-actions'] *) {
      display: inline-grid;
      place-items: center;
      min-width: 1.5rem;
      width: auto;
      height: 1.5rem;
      background: transparent;
      color: var(--hui-muted);
      &:is(:hover, :focus-visible):not(:disabled) { color: var(--hui-ink); }
    }
    &:is([data-response-hover], :focus-within) button:is([data-slot='aui_msg-reactions'], [data-slot='aui_msg-actions'] *):not(:disabled) { opacity: 1; }
    button[data-slot='aui_msg-reactions'] { order: -1; }
    time[datetime] {
      order: 1;
      margin-inline: 0.25rem 0;
      font-size: calc(0.6875rem * var(--chat-text-scale, 1));
    }
  }

  /* Chat header: a flat bar (bar-height) over header-rule, the agent 16px in. This bar is
     Simple mode's; Advanced mode's header and agent chip follow below. */
  .portal-simple-panel-toggle-wrap { box-sizing: border-box; min-height: var(--hui-bar-height); padding-block: 0; }
  &:has(.chat-agent-chip) .portal-simple-panel-toggle-wrap { border-bottom: 1px solid var(--hui-header-rule); }
  &:has(.portal-simple-panel-toggle-wrap) {
    .chat-agent-chip { font-size: var(--hui-text); font-weight: 400; }
    .chat-agent-chip-name { line-height: 1.25rem; } /* Hermes' 1 clips descenders */
    .chat-agent-chip-anchor[data-placement='band'] { margin-inline-start: -0.25rem; }
    /* Hermes leaves the chip floating over the messages when the chat mounts before the bar. Lift it
       into the bar: fixed escapes the chat's clipping, and with no insets it starts from the chat's
       top-left corner, right under the bar. */
    .chat-agent-chip-anchor[data-placement='floating'] {
      position: fixed;
      inset: auto;
      margin-block-start: -2.28125rem;
      margin-inline-start: 0.5rem;
    }
  }
  &:has(.portal-simple-panel-toggle-wrap) .chat-agent-chip,
  .portal-simple-panel-toggle {
    block-size: var(--hui-control-size);
    border-color: transparent;
    border-radius: var(--hui-radius-control);
    background-color: transparent;
    box-shadow: none;
  }
  .portal-simple-panel-toggle { inline-size: var(--hui-control-size); color: var(--hui-ink); }
  &:has(.portal-simple-panel-toggle-wrap) .chat-agent-chip:hover,
  .portal-simple-panel-toggle:hover {
    background: var(--hui-hover);
  }
  .portal-simple-panel-toggle[data-active='true'] { background: var(--hui-pressed); }

  /* Advanced mode's chat header, the same 44px bar: bare 28px buttons, and a lone tab is a
     plain title, in the side panel too. Only among several does the open one get a tile
     (measured): 32px, one step off the bar, a light grey rim, the × after the label. */
  --portal-chat-bar-height: var(--hui-bar-height);
  [data-tree-group] > [data-panel-header] {
    [data-zone-tabstrip] [role='tab'] {
      block-size: 2rem;
      padding-inline: 0.25rem;
      border-radius: var(--hui-radius-control);
      font-weight: 400;
      &[data-active='true']:not(:only-child) {
        &, &:hover {
          background-color: var(--hui-tab);
          box-shadow: inset 0 0 0 1px var(--hui-tab-rim);
        }
      }
      /* Hermes keeps this room on the tab instead, which the padding above takes away. */
      [data-slot='pane-tab-label'] { padding-inline: 0.5rem; }
      .pane-tab-content > span:first-child:not(:last-child) { margin-inline-start: 0.5rem; }
      .pane-tab-content > span:first-child:not(:last-child) + [data-slot='pane-tab-label'] { padding-inline-start: 0.75rem; }
    }
    /* Hermes puts a side panel tab's × over its icon; here it has its own room at the end, and the
       open tab always shows it. An unsaved-changes dot sits in the same place until hover. */
    [data-zone-tabstrip] [role='tab'][data-slot='pane-tab'][data-closeable] {
      --pane-tab-close-width: 1.25rem;
      [data-slot='pane-tab-close'] {
        inset-inline: auto 0.375rem;
        inline-size: 1.25rem;
        align-items: center;
        > button { block-size: 1.25rem; border-radius: 4px; color: var(--hui-ink); }
        > button:hover { background: var(--hui-pressed); }
        svg { font-size: 1rem !important; } /* beats its inline 11px */
      }
      > .pane-tab-content { padding-inline-end: 1.125rem; mask-image: none; }
      > .pane-tab-content > span:first-child:not(:last-child) { opacity: 1; }
      &[data-active='true']:not(:only-child, :has(> .pane-tab-content + [aria-hidden])) [data-slot='pane-tab-close'] {
        opacity: 1;
        pointer-events: auto;
      }
    }
    [data-zone-tabstrip] [role='tab']:only-child {
      flex: 0 1 auto;
      max-inline-size: 24rem;
      padding-inline: 0;
      &, &:hover { background: transparent; }
    }
  }
  /* Overview's title starts on its sections' text edge. */
  [data-zone-pane='portal-overview'] > [data-panel-header] [data-zone-tabstrip] [role='tab']:only-child { margin-inline-start: -0.0625rem; }
  /* Every glyph in the two headers is 16px on a 28px button, 4px apart, in one ink. */
  [data-tree-group] > [data-panel-header] {
    :is(.portal-chrome-button, .portal-panel-add-tool, .portal-panel-more-tool) {
      inline-size: var(--hui-control-size);
      block-size: var(--hui-control-size);
      padding: 0;
    }
    :is(.portal-chrome-button, .portal-panel-add-tool, .portal-panel-more-tool) > svg,
    [role='tab'] .pane-tab-content > span:first-child:not(:last-child) svg[data-pixel-icon] {
      width: 1rem;
      height: 1rem;
      font-size: 1rem;
    }
    .portal-panel-add-tool + .portal-panel-more-tool { margin-inline-start: 0.25rem; }
  }
  /* The side panel's toolbars (Review, Files, Browser, Terminal): the header's buttons again, the
     last one under its ⋯. Hermes draws 13px glyphs on 20-24px, dims the Browser's, and nudges
     Review's only when they have no tooltip. */
  :is([data-slot='review-pane'], [data-slot='files-pane']) [data-slot='pane-section-header'] {
    align-items: center;
    padding-block: 0.5rem;
  }
  [data-slot='preview-browser-bar'] { min-height: var(--hui-bar-height); padding-inline-start: 0.5rem; }
  .group\\/rail { height: var(--hui-bar-height); padding-inline-start: 0.5rem; }
  :is([data-slot='review-pane'], [data-slot='files-pane']) [data-slot='pane-section-header'],
  [data-slot='preview-browser-bar'],
  .group\\/rail {
    gap: 0.25rem;
    padding-inline-end: 0.5rem;
    button:not([role='tab'], .absolute, .w-4) {
      inline-size: var(--hui-control-size);
      block-size: var(--hui-control-size);
      margin: 0;
      border-radius: var(--hui-radius-control);
      color: var(--hui-ink);
      &:not(.opacity-0, :disabled) { opacity: 1; }
      &:is(:hover, [data-state='open']) { background: var(--hui-hover) !important; color: var(--hui-ink) !important; }
      &[aria-pressed='true'] { background: var(--hui-pressed); }
    }
  }
  /* Its address: the standard field (28px, 13px text, fill only), not Hermes' 11px one. The size
     attribute outranks Hermes' own rule for that size. */
  [data-slot='preview-browser-bar'] [data-slot='input'][data-field-size='xs']:not([data-field='bare']) {
    height: var(--hui-control-size);
    padding-block: 0;
    padding-inline: 0.625rem 2rem;
    background: var(--hui-raised);
    font-size: var(--hui-text-small);
    &.pl-6 { padding-inline-start: 1.75rem; } /* room for the loading glyph */
  }
  [data-slot='preview-browser-bar'] button.absolute { color: var(--hui-ink); opacity: 1; } /* Copy URL */
  .group\\/rail [role='tab'] { border-radius: var(--hui-radius-control); font-size: var(--hui-text); }
  /* The open diff's own bar, on the same right edge. */
  [data-slot='review-diff'] > :first-child {
    padding-inline-end: 0.5rem;
    button { inline-size: var(--hui-control-size); block-size: var(--hui-control-size); border-radius: var(--hui-radius-control); color: var(--hui-ink); }
  }
  :is([data-slot='portal-chat-bar-tools'] .portal-chrome-button, .portal-panel-add-tool, .portal-panel-more-tool) {
    border-radius: var(--hui-radius-control);
    background: transparent;
    box-shadow: none;
    color: var(--hui-ink);
    &:is(:hover, [data-state='open']):not(:disabled) { background: var(--hui-hover); color: var(--hui-ink); }
    &[aria-pressed='true'] { background: var(--hui-pressed); }
  }

  /* Composer: one bar of control-size controls inside composer-pad, radius-composer and composer-rim. */
  [data-redesigned-composer] [data-slot='composer-surface'] { border-radius: var(--portal-radius-composer) !important; box-shadow: var(--hui-composer-shadow) !important; }
  .portal-composer-edge { display: none !important; }
  .portal-composer-edge + [aria-hidden] {
    bottom: 0; /* Hermes lifts the fill 2px for the edge hidden above */
  }
  [data-portal-composer] [data-slot='composer-surface'] { padding: var(--hui-composer-pad); border-color: var(--hui-composer-rim) !important; }
  /* This inner layer clips, and inheriting the card's 14px cut into Send's right corners. */
  [data-portal-composer] [data-slot='composer-fade'] { border-radius: 0; }

  /* The status tray (queue, background jobs, subagents): a narrower tab tucked behind the composer's
     top edge, instead of Hermes' full-width cap fused onto it. Its bottom runs half a corner under
     the composer, which keeps its own rounded top and sits on top. The 5px is the composer root's
     grab margin. While the tray is open its grip handle stands down; a folded tray brings it back. */
  [data-redesigned-composer] [data-slot='composer-status-stack'] > div {
    --hui-tray-tuck: calc(var(--hui-radius-composer) / 2);
    margin-inline: calc(5px + var(--hui-tray-inset));
    padding-block: 0.125rem var(--hui-tray-tuck);
    border: var(--hui-rim-width) solid var(--hui-tray-rim) !important;
    border-bottom: 0 !important;
    border-radius: var(--hui-radius-tray) var(--hui-radius-tray) 0 0;
    background-color: var(--hui-tray);
    box-shadow: none;
  }
  [data-redesigned-composer] > .status-drawer:not([data-collapsed]):has([data-slot='composer-status-stack']) ~ [data-portal-composer] {
    position: relative;
    z-index: 1;
    margin-block-start: calc(var(--hui-radius-composer) / -2);
    [data-slot='composer-surface'] { border-radius: var(--portal-radius-composer) !important; }
    .status-drawer-toggle { display: none; }
  }
}
@media (hover: hover) and (pointer: fine) {
  :root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] [data-portal-composer] {
    --composer-control-size: var(--hui-control-size);
    [data-slot='composer-surface'] { --composer-input-min-height: var(--hui-control-size); }
    .portal-composer-field { min-height: var(--hui-control-size); }
    .portal-composer-tools :is([data-testid='model-pill'], [data-testid='reasoning-pill']) { height: var(--hui-control-size); }
    /* Talk and dictation swap the row for a strip; keep it 28px so the bar never grows. */
    .portal-composer-strip { min-height: var(--hui-control-size); }
    .portal-voice-end { height: var(--hui-control-size); }
  }
}
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  [data-portal-composer] {
    .portal-composer-attach .codicon-add { scale: 1.25; }
    :is(.portal-composer-attach, .portal-composer-mic, [data-testid='model-pill']) { color: var(--hui-ink); }
    .portal-composer-mic [data-pixel-icon='mic'] { width: var(--hui-icon-size); height: var(--hui-icon-size); }
    .portal-composer-voice-toggle {
      margin-inline-start: -1px;
      .codicon { font-size: 0.5rem !important; }
    }
    .portal-composer-tools :is([data-testid='model-pill'], [data-testid='reasoning-pill']) {
      border-radius: var(--hui-radius-control) !important;
      font-size: var(--hui-text-small);
      font-weight: 400;
    }
    .portal-composer-tools [data-testid='reasoning-pill'] {
      padding-inline: 0.375rem;
      color: var(--hui-muted);
      .portal-composer-pill-caret { display: none; }
    }
    /* Send is the one element filled with the picked accent; Talk is a bare icon and Stop a grey button. */
    :is(.portal-composer-send, .portal-composer-talk, .portal-composer-stop) { border-radius: var(--hui-radius-send) !important; }
    .portal-composer-send { background: var(--hui-send); color: var(--hui-send-ink); }
    .portal-composer-send:hover:not(:disabled) { background: color-mix(in srgb, var(--hui-send) 88%, #fff); }
    .portal-composer-send:disabled { background: transparent; color: var(--hui-muted); opacity: 1; }
    .portal-composer-talk { background: transparent; color: var(--hui-ink); }
    .portal-composer-talk:hover:not(:disabled) { background: rgb(var(--hui-veil) / 0.08); }
    .portal-composer-stop:hover:not(:disabled) { background: var(--hui-control-hover); }
    .portal-voice-avatar { width: 1.25rem; height: 1.25rem; }
    .portal-voice-avatar > .portal-agent-orb { width: 100% !important; height: 100% !important; } /* beats its inline 32px */
    .portal-voice-avatar::before { inset: -4px; }
    .portal-voice-status { font-size: var(--hui-text-small); }
    .portal-voice-strip [data-pixel-icon='mic'] { width: var(--hui-icon-size); height: var(--hui-icon-size); }
    .portal-voice-end {
      gap: 0.25rem;
      padding: 0 0.625rem 0 0.5rem;
      border-radius: var(--hui-radius-control) !important;
      font-size: var(--hui-text-small);
    }
    .portal-voice-end:hover:not(:disabled) { background: var(--hui-control-hover); }
  }

}

/* The agent chip in Advanced mode: Hermes floats it over the first message. Only its face shows, in
   the header ahead of the title; fixed escapes the chat's clipping, and with no insets it starts
   from the chat's top-left corner, right under the bar. Phones keep Hermes' chip, since the bar
   leads with the menu button there. */
@media (min-width: 640px) {
  :root:root[data-shell='portal'][data-hermes-theme^='hermui-flint']:not(:has(.portal-simple-panel-toggle-wrap)) {
    .chat-agent-chip-anchor[data-placement='floating'] {
      position: fixed;
      inset: auto;
      margin-block-start: -2.25rem;
      margin-inline-start: 0.5rem;
    }
    .chat-agent-chip {
      inline-size: var(--hui-control-size);
      block-size: var(--hui-control-size);
      justify-content: center;
      padding: 0;
      border-color: transparent;
      border-radius: var(--hui-radius-control);
      background: transparent;
      box-shadow: none;
      &:hover { background: var(--hui-hover); }
    }
    .chat-agent-chip-name { position: absolute; inline-size: 1px; block-size: 1px; clip-path: inset(50%); }
    &:has(.chat-agent-chip-anchor[data-placement='floating']:not([inert] *)) [data-panel-header]:has([data-slot='portal-chat-bar-tools']) [data-zone-tabstrip] {
      padding-inline-start: 2.125rem;
    }
  }
}

/* ───── Advanced mode's status bar: a row under the composer ─────
   Plain 13px text between the composer's edges, the folder first and the rest at the end, no badges.
   Hermes puts the bar in a gap under the workspace frame, which this skin closes. So the composer
   rises to make room, and the bar (a child of body) is anchored to its card. */
@media (min-width: 640px) and (min-height: 30.01rem) {
  :root:root[data-shell='portal'][data-hermes-theme^='hermui-flint']:has([data-slot='portal-status-bar']):not([data-viewport-short], [data-virtual-keyboard='open']) {
    [data-slot='composer-dock'][data-redesigned-composer]:not([data-popped-out]) {
      --portal-composer-dock-floor: 2.5rem;
      /* Centred by margins: an anchor is measured before its transform. */
      left: 0;
      right: 0;
      margin-inline: auto;
      translate: none;
    }
    [data-room-composer] { padding-bottom: 2.5rem; }
    :is(
      [data-slot='composer-dock'][data-redesigned-composer]:not([data-popped-out]) [data-slot='composer-surface'],
      [data-room-composer-surface]
    ):not([inert] *) { anchor-name: --hui-composer-anchor; }

    /* A page over the chat hides the composer, and the chat's readouts with it. */
    &:has([data-overlay-surface][data-page-surface]) [data-slot='portal-status-bar'],
    &:has([data-tree-group][data-zone-page]):not(:has(
      [data-slot='composer-dock'][data-redesigned-composer]:not([data-popped-out], [inert] *),
      [data-room-composer-surface]:not([inert] *)
    )) [data-slot='portal-status-bar'] { display: none; }

    &:has(
      [data-slot='composer-dock'][data-redesigned-composer]:not([data-popped-out], [inert] *),
      [data-room-composer-surface]:not([inert] *)
    ) [data-slot='portal-status-bar'] {
      inset: calc(anchor(--hui-composer-anchor bottom) + 0.375rem) anchor(--hui-composer-anchor right) auto anchor(--hui-composer-anchor left);
      max-width: none;
      justify-content: flex-end;
      padding-inline: 0.625rem 0.4375rem;
    }
    /* No docked composer to sit under: Hermes' gap comes back, in the chat's colour. */
    &[data-portal-status-bar]:not(:has(
      [data-overlay-surface][data-page-surface],
      [data-tree-group][data-zone-page],
      [data-slot='composer-dock'][data-redesigned-composer]:not([data-popped-out], [inert] *),
      [data-room-composer-surface]:not([inert] *)
    )) {
      --portal-workspace-inset-bottom: 2.25rem !important;
      --portal-status-bar-floor: 0.25rem;
      [data-slot='layout-cover'] { box-shadow: 0 2.25rem var(--hui-canvas); }
    }
  }
  @container chat-stage (min-height: 34rem) {
    :root:root[data-shell='portal'][data-hermes-theme^='hermui-flint']:has([data-slot='portal-status-bar']):not([data-viewport-short], [data-virtual-keyboard='open'])
      [data-chat-landing='true'] [data-slot='composer-dock'][data-redesigned-composer]:not([data-popped-out]) {
      top: 0;
      bottom: 1.875rem; /* Hermes' 15px above the middle */
      height: fit-content;
      margin-block: auto;
      translate: none;
    }
  }
}
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  --portal-status-bar-height: 1.75rem;
  --portal-status-bar-gap: 0.25rem;
  --portal-status-bar-glyph: 0.875rem;
  --portal-status-bar-rest-opacity: 1;
  [data-slot='portal-status-bar'][data-open]::before { content: none; }
  [data-slot='portal-status-bar-items'] { flex: 1; }
  [data-slot='portal-status-bar-chip'] {
    border-radius: var(--hui-radius-control);
    > * {
      padding-inline: 0.375rem;
      border-radius: var(--hui-radius-control);
      background: transparent;
      color: var(--hui-muted);
      font-size: var(--hui-text-small);
      font-weight: 400;
    }
    > :is(button, a):is(:hover, [data-state='open']) { background: var(--hui-hover); color: var(--hui-ink); }
    > .text-primary { color: var(--hui-ink); } /* an update is waiting */
    &:is([data-status-item='workspace-cwd'], [data-status-item='approval-mode']) > * { color: var(--hui-ink); }
    > * > svg { flex: none; width: var(--hui-icon-size-small); height: var(--hui-icon-size-small); font-size: var(--hui-text); }
    /* A narrow composer cuts the versions short before the folder. They go without their "#". */
    &[data-status-item^='version-'] {
      &, > * { flex: 0 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; }
      > * > svg:not(.animate-spin) { display: none; }
    }
    &[data-status-item='workspace-cwd'] {
      min-width: min-content;
      max-width: 14rem;
      margin-inline-end: auto;
      > * { min-width: 5.5rem; }
      > *::after {
        content: '';
        flex: none;
        width: 0.875rem;
        height: 0.875rem;
        margin-inline-start: 0.125rem;
        background: var(--hui-muted);
        mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / contain no-repeat;
      }
    }
  }
  [data-slot='portal-status-bar'] [data-slot='portal-status-bar-toggle'] {
    border: 0;
    border-radius: var(--hui-radius-control);
    background: transparent;
    box-shadow: none;
    color: var(--hui-muted);
    &:hover { background: var(--hui-hover); color: var(--hui-ink); }
  }

  /* Pills for chips and segmented controls, round tool rows. */
  [data-slot='aui_thread-content'] [data-tool-summary] .tool-summary-btn { border-radius: var(--hui-radius-card); }

  /* Selected agent: a filled row, not the animated outline. */
  .portal-agent-outline { display: none !important; }

  /* No "Hermes Agent" wordmark + search row at the top of the nav (search stays on ⌘K),
     nor its logo badge when collapsed: \`[\` or a click on the nav's edge expands it. */
  [data-slot='global-nav'] .portal-nav-header { display: none !important; }

  /* ───── Left nav: quiet sidebar rows ─────
     Measured: 32px rows on a 34px pitch, ~9px inset from the window edge, no bold. */
  --portal-nav-ink: var(--hui-ink-soft);
  --portal-nav-ink-active: var(--hui-ink-strong);
  --portal-nav-count-ink: var(--hui-nav-count);
  --portal-nav-fill-hover: var(--hui-hover-soft);
  --portal-nav-fill-selected: var(--hui-control);

  [data-slot='global-nav'][data-expanded='true'] {
    &.portal-rail { padding: max(3.75rem, var(--window-native-top, 0px)) 0.5625rem 0.75rem; gap: 0.75rem; }
    .portal-rail-group { gap: 2px; }
    .portal-nav-row {
      height: 1.875rem; /* 30px: a px off each of the 32px row's sides */
      gap: 0.6875rem;
      padding-inline: 0.5rem;
      margin-inline: 0;
      border-radius: var(--hui-radius-row);
      font-size: var(--hui-text);
      font-weight: 400;
      line-height: 1.25rem;
      letter-spacing: 0;
      transition: background-color 120ms ease, color 120ms ease;
    }
    .portal-nav-row:is([aria-current='page'], [aria-expanded='true']) { font-weight: 400; }
    .portal-nav-row-icon { width: var(--hui-icon-size); height: var(--hui-icon-size); font-size: 1rem; }
    .portal-nav-row-icon :is(svg, .codicon[class*='codicon-']) { width: var(--hui-icon-size); height: var(--hui-icon-size); font-size: 1rem; }
    .portal-nav-row-count { font-size: var(--hui-text-tiny); }
  }
  [data-slot='global-nav'] .portal-rail-divider {
    background-color: rgb(var(--hui-veil) / 0.08);
  }

  /* The nav's resize strip: the same hairline as a pane sash, seam to seam, Send's accent on
     hover and drag. Hermes floats a 2px rounded bar of 60% white 8px clear of each end. */
  --portal-nav-handle-hover: var(--portal-raw-accent);
  .portal-nav-resize-handle::after {
    inset-block: 0;
    inset-inline-start: 0.1875rem; /* the seam sits 3px into the 6px strip */
    width: 1px;
    border-radius: 0;
  }
  [data-dragging='true'] .portal-nav-resize-handle::after { background: var(--portal-raw-accent); }

  /* The other draggers, in the same accent: list/detail splits and table columns, whose line shows
     only on hover and drag and is the handle's one use of this token; then the preview console's
     grip and the layout editor's bars (coloured inline, hence !important). */
  :is([class~='group/vsash'], [class~='group/sash'], [data-md-col-handle]) {
    --ui-stroke-secondary: var(--portal-raw-accent);
  }
  [role='separator'].cursor-row-resize:not([data-sash-overlap]):is(:hover, :active) > span {
    background: var(--portal-raw-accent);
    opacity: 1;
  }
  [data-resizer]:is(:hover, :active) > span { background: var(--portal-raw-accent) !important; }

  /* Flush workspace: no 6px gap between the window edge and the chats/chat panels, no outer
     rounded frame. Only a hairline on the left separates it from the menu. */
  --portal-workspace-inset-top: 0px !important;
  --portal-workspace-inset-end: 0px !important;
  --portal-workspace-inset-bottom: 0px !important;

  [data-slot='layout-cover'] { margin: 0 !important; }
  [data-slot='layout-tree'] { border-width: 0 0 0 1px !important; border-radius: 0 !important; }
  [data-slot='layout-cover']::before,
  [data-slot='layout-cover']::after { display: none !important; }
  [data-overlay-surface][data-page-surface] { padding: 0 !important; }
  [data-overlay-surface][data-page-surface] [data-glass-raised] {
    border-width: 0 0 0 1px !important;
    border-radius: 0 !important;
    box-shadow: none !important;
  }
}

/* ───── Loading spinner ─────
   Hermes' Loader curves (chat loading, pages, cards) and the connecting screen's wing become the
   same arc spinner, in the picked accent. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  --hui-spinner: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10' fill='none' stroke='%23000' stroke-width='1.6'%3E%3Ccircle cx='5' cy='5' r='4' stroke-opacity='.25'/%3E%3Cpath d='M5 1a4 4 0 0 1 4 4' stroke-linecap='round'/%3E%3C/svg%3E");

  /* Every Loader: an inline-grid wrapper around an SVG whose only g holds a path at 0.1 opacity. */
  div:has(> svg > g > path[opacity='0.1']) {
    > svg { display: none; }
    &::before {
      content: '';
      width: 1.25rem;
      height: 1.25rem;
      max-width: 100%;
      max-height: 100%;
      background: var(--hui-accent-ink);
      mask: var(--hui-spinner) center / contain no-repeat;
      animation: portal-indicator-spin var(--portal-motion-spin) var(--portal-ease-indicator-spin) infinite;
      @media (prefers-reduced-motion: reduce) { animation: none; }
    }
  }

  /* Connecting screen: the spinner alone, in place of the wing and its headline, which stay for
     screen readers. A note that a cloud machine is waking still shows under it. */
  .portal-connecting-stack { gap: 0.75rem; }
  .portal-connecting-stack::before {
    content: '';
    width: 1.25rem;
    height: 1.25rem;
    background: var(--hui-accent-ink);
    mask: var(--hui-spinner) center / contain no-repeat;
    animation: portal-indicator-spin var(--portal-motion-spin) var(--portal-ease-indicator-spin) infinite;
    @media (prefers-reduced-motion: reduce) { animation: none; }
  }
  .portal-connecting-wing { display: none; }
  :is(.portal-connecting-headline, .portal-connecting-subtitle) {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  /* Once connected, Hermes holds the screen a second more for the wing to dissolve: fade at once. */
  [data-glass-opaque]:has(> .portal-connecting-stack > .portal-connecting-copy.opacity-0) {
    opacity: 0;
    pointer-events: none;
  }
}

/* ───── HUD mode: the chat's own colours ─────
   Hermes lays the HUD's transcript on a see-through navy sheet, inks every line white (yours in blue)
   and drops your bubble. While you type, when the sheet is up, it is the regular chat instead. Out of
   focus there is no sheet, only text over another app, so Hermes' white ink and shadow stay. Hermes
   forces the ink on every element from two variables, so quieter text re-points them. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] [data-hud-shell] {
  --turn-block-gap: 0.75rem; /* room between your bubble and the reply */
  [data-hud-glass] { background: var(--hui-canvas); }
  /* Hermes insets the sheet 6px at the sides only, and the window's own macOS blur shows there as a
     grey strip. Run it edge to edge in the composer's rim and corners, and up behind the bar, so no
     blur shows past the bar's round bottom corners either. */
  --hud-band-inset: 0px;
  &[data-hud-band][data-hud-edge='top'] [data-hud-glass] {
    top: calc(var(--hud-bar-height, var(--composer-fallback-height)) - var(--portal-radius-composer));
    height: calc(var(--hud-band-height, 0px) + var(--portal-radius-composer));
    border: 1px solid var(--hui-composer-rim);
    border-top: 0;
    border-radius: 0 0 var(--portal-radius-composer) var(--portal-radius-composer);
  }
  [data-slot='composer-surface'] { background: var(--hui-composer) !important; }
  [data-slot='composer-bounds'] { --hud-overlay-ink-user: var(--hud-overlay-ink); }

  &[data-hud-typing] {
    --hud-bubble-fill: color-mix(in srgb, var(--hui-bubble) var(--user-bubble-keep, 100%), transparent);
    [data-slot='composer-bounds'] {
      --hud-overlay-ink: var(--hui-ink);
      text-shadow: none;
    }
    [data-slot='aui_thread-content'] {
      .aui-md a.ref:not([data-ref]) { --hud-overlay-ink: var(--hui-link); }
      :is(
        [data-slot='aui_turn-work-summary']:not(:hover, :has(:focus-visible)),
        [data-slot='aui_turn-activity'],
        [data-slot='aui_response-loading'],
        [data-slot='aui_msg-footer'],
        [data-slot='aui_user-bubble-tail']
      ) {
        --hud-overlay-ink: var(--hui-muted);
        --hud-overlay-ink-user: var(--hui-muted);
      }
      [data-slot='aui_msg-footer'] button:is(:hover, :focus-visible):not(:disabled) { --hud-overlay-ink: var(--hui-ink); }
    }
  }
}

/* ───── Chats panel: a plain list ─────
   28px icon buttons, 14px row titles over 13px grey
   subtitles, ~16px content inset. Selected rows are 12px round on two
   lines, 8px on one. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  --portal-sidebar-head-top: 0.75rem;
  --portal-sidebar-head-bottom: 0.625rem;
  --portal-sidebar-head-start: 1rem;
  --portal-sidebar-head-end: 0.625rem;
  --portal-sidebar-inset: 1rem;
  --portal-sidebar-bleed: 0.5rem;
  --portal-sidebar-actions-gap: 0.375rem;
  --portal-sidebar-section-gap: 0.75rem;
  --portal-sidebar-search-button: var(--hui-control-size);
  --portal-sidebar-action: transparent;
  --portal-sidebar-action-key: transparent;
  --portal-sidebar-action-rim: transparent;
  --portal-sidebar-action-pad: 0.5rem;
  --portal-sidebar-action-gap: 0.625rem;
  --portal-sidebar-action-weight: 400;
  --portal-sidebar-hover: var(--hui-hover-soft);
  --portal-sidebar-press: rgb(var(--hui-veil) / 0.08);
  --portal-sidebar-row-selected: var(--hui-row-selected);
  --portal-sidebar-row-selected-rule: transparent;
  --portal-sidebar-row-radius: var(--hui-radius-row);
  --portal-sidebar-chat-radius: var(--hui-radius-row);
  --portal-sidebar-chat-row: 2.125rem; /* 32px fill on a 34px pitch, like the left nav */
  --portal-sidebar-chat-fill-gap: 2px;
  --portal-sidebar-row: 2rem;
  --portal-sidebar-label-size: 0.8125rem;
  --portal-sidebar-caption: 0.8125rem;
  --portal-sidebar-label: var(--hui-muted);
  --portal-sidebar-meta: var(--hui-muted);
  --portal-sidebar-machine-head: 2rem;
  --portal-sidebar-machine-pad: 0px;
  --portal-sidebar-agent-inset: 0px;
  --portal-sidebar-agent-radius: calc((var(--hui-radius-row) + var(--hui-radius-card)) / 2); /* between a row's corners and a card's */
  --portal-sidebar-agent-pad-block: 0.375rem;
  --portal-sidebar-agent-pad-start: 0.5rem;
  --portal-sidebar-agent-pad-end: 0.5rem; /* Hermes takes 8px off: the chevron lines up with the machine rows' */
  --portal-sidebar-agent-gap: 0.625rem;
  --portal-sidebar-agent-avatar: 2rem;
  --portal-sidebar-agent-fill-open: var(--hui-row-selected);
  --portal-sidebar-agent-hover: var(--hui-hover-soft);
  --portal-sidebar-agent-subtitle: var(--hui-muted);
  --portal-sidebar-agent-subtitle-open: var(--hui-meta-active);
  --portal-sidebar-chat-ink: var(--hui-sidebar-ink);

  .portal-sidebar { font-size: var(--hui-text); }
  /* Window Glass (on by default on macOS) clears this panel for the window's tint, which is the left
     nav's grey, while its rows still paint the panel's own colour and turn into dark boxes. Only the
     nav stays glass. */
  &[data-hermes-glass] [data-tree-group] .portal-sidebar { background: var(--portal-sidebar-background); }
  .portal-sidebar-wordmark {
    font-family: var(--portal-font-body);
    font-size: var(--hui-text);
    font-weight: 500;
    line-height: 1.25rem;
    letter-spacing: 0;
  }
  /* Header icons: bright 16px glyphs on 28px buttons, 32px apart. The last glyph
     ends level with the rows' times. */
  .portal-sidebar-head [data-slot='portal-sidebar-head-actions'] { gap: 0.25rem !important; }
  .portal-sidebar-head :is(button, [role='button']) {
    width: var(--hui-control-size) !important;
    height: var(--hui-control-size) !important;
    min-width: var(--hui-control-size);
    padding: 0 !important;
    border-radius: var(--hui-radius-control);
    background: transparent;
    color: var(--hui-ink);
    margin-block: -0.25rem;
  }
  .portal-sidebar-head :is(button, [role='button']):hover {
    background: var(--hui-hover);
  }
  .portal-sidebar-head :is(button, [role='button']) svg { width: var(--hui-icon-size); height: var(--hui-icon-size); }
  /* New chat: a plain row, no keycaps. It ends well clear
     of the first list label: the column's 6px gap and the caption's 10px top padding leave 16px,
     so this adds the rest of ~30px. The search field holds the same slot (HADESK-53). */
  .portal-new-session { min-height: 2rem; border-radius: var(--hui-radius-control); margin-bottom: 0.875rem; }
  .portal-sidebar-content > .portal-sidebar-search-row { margin-bottom: 0.875rem; }
  .portal-sidebar .portal-new-session > button { border-radius: var(--hui-radius-control); font-size: var(--hui-text); font-weight: 400; color: var(--hui-ink-soft); }
  /* Its agent picker: a 28px control with plain text and a chevron;
     no divider. */
  .portal-sidebar .portal-new-session > .portal-new-session-picker {
    align-self: center;
    height: var(--hui-control-size);
    gap: 0.375rem;
    padding: 0 0.5rem;
    border: 0;
    > .portal-agent-orb { width: 1rem !important; height: 1rem !important; } /* icon size; beats its inline 20px */
  }
  /* Its menu: "Start blank chat" centers its plus in the avatars' 22px column, level with its
     title; the hint wraps into two even lines under it. */
  .new-session-option > span:last-child { gap: 0.5rem; }
  .new-session-option-tile { min-width: 1.375rem; background: none; }
  .new-session-option-tile { height: 1.25rem; place-items: center; .codicon { font-size: 1rem; } }
  .new-session-option > span:last-child:has(> .new-session-option-tile) { align-items: flex-start; padding-block: 0.125rem; }
  .new-session-option-name { line-height: 1.25rem; }
  .new-session-option-hint {
    color: var(--hui-muted);
    font-size: var(--hui-text-tiny);
    line-height: 1rem;
    text-wrap: balance;
  }
  .portal-sidebar .portal-kbd { display: none; }
  /* Section and machine headings read as quiet 13px labels. */
  .portal-sidebar :is(.portal-section-title, .portal-machine-row) { font-size: var(--hui-text-small); font-weight: 400; color: var(--hui-muted); }
  .portal-sidebar .portal-machine-status { font-size: var(--hui-text-tiny); }
  /* An open machine's header keeps all four corners and sits 2px clear of its first agent.
     It sticks while agents scroll under it, so its own square box stays opaque
     and the hover fill moves to a rounded layer on top. */
  .portal-sidebar [data-slot='gateway-group'][data-open='true'] {
    > [data-slot='gateway-heading'] {
      border-radius: 0;
      background-image: linear-gradient(var(--portal-sidebar-background), var(--portal-sidebar-background));
      &::before {
        content: '';
        position: absolute;
        z-index: -1;
        inset: 0;
        border-radius: var(--portal-sidebar-machine-radius);
        background: var(--portal-machine-head-state);
        pointer-events: none;
      }
    }
    .portal-machine-agents { padding-top: 2px; }
  }
  /* A machine row's ⋮: a 24px rounded square. Hermes' 28px on the 12px surface corner is nearly a
     circle and almost fills the 32px row. The 2px inset keeps the dots where they were. */
  @media (hover: hover) and (pointer: fine) {
    .portal-sidebar .portal-status-more {
      inset: 2px 2px auto auto;
      width: 1.5rem;
      height: 1.5rem;
      border-radius: 6px;
    }
  }
  /* Agent rows: 48px, a 14px title 2px over a 12px grey line. The 32px avatar starts level with
     the section labels. */
  .portal-sidebar .portal-agent-name {
    font-size: var(--hui-text);
    font-weight: 400;
    line-height: 1.125rem;
    color: var(--hui-ink);
  }
  .portal-sidebar [data-slot='agent-heading'] .portal-agent-text { gap: 0.125rem; }
  .portal-sidebar .portal-agent-subtitle { font-size: var(--hui-text-tiny); line-height: 1rem; }
  /* Settings' other Sidebar views, Compact (slim) and Extra compact (rows): Hermes' own one-line
     heights, which the sizes above would otherwise override. */
  &:is([data-portal-sidebar='slim'], [data-portal-sidebar='rows']) {
    --portal-sidebar-agent-radius: var(--hui-radius-control);
    .portal-sidebar [data-slot='agent-heading'] .portal-agent-text { gap: 0.5rem; }
  }
  &[data-portal-sidebar='slim'] { --portal-sidebar-agent-avatar: 1.5rem; }
  &[data-portal-sidebar='rows'] {
    --portal-sidebar-machine-head: 1.75rem;
    --portal-sidebar-agent-pad-block: 0.25rem;
    --portal-sidebar-agent-avatar: 1.25rem;
    --portal-sidebar-agent-gap: 0.5rem;
    --portal-sidebar-chat-row: 2rem;
  }
  /* Opening an agent's chat swaps its orb for a loader glyph. The stock slot lays that glyph out
     inline on the text baseline, so it sits low and hard left in the avatar circle. */
  .portal-sidebar [data-slot='agent-heading'] .portal-agent-avatar:has(> .codicon) {
    display: grid;
    place-items: center;
  }
  /* Its ⋮, + and chevron: 24px buttons edge to edge, so the text gets the room. */
  @media (hover: hover) and (pointer: fine) {
    .portal-sidebar [data-slot='agent-heading'] {
      gap: 0;
      :is(.portal-agent-collapse, .portal-agent-new, .portal-agent-menu-trigger) {
        width: 1.5rem;
        height: 1.5rem;
        margin-inline-start: 0;
      }
    }
  }
  /* Hovered or open, ⋮ and + take the same fill as a chat row's ⋮, so they stand off the card's
     hover (Hermes leaves them transparent). The chevron stays bare: a fill would touch the card's edge. */
  .portal-sidebar [data-slot='agent-heading'] :is(.portal-agent-new, .portal-agent-menu-trigger):is(:hover, [data-state='open']) {
    background: var(--portal-sidebar-press);
  }
  .portal-sidebar .portal-session-row { font-size: var(--hui-text); }
  /* An unsent chat's "Untitled chat" placeholder is still a real row: Hermes italicizes it, this
     keeps it upright like any other title. */
  .portal-sidebar .portal-session-row[data-provisional='true'] { font-style: normal; }
  /* One selected row, never bold: while the open chat shows in the list, its agent's card rests. */
  .portal-sidebar [data-slot='agent-group']:has(.portal-agent-collapse[aria-expanded='true']):has(.portal-session-row[aria-current='page']) [data-slot='agent-heading'] {
    --portal-sidebar-agent-fill-open: transparent;
    --portal-sidebar-agent-subtitle-open: var(--hui-muted);
  }
  .portal-sidebar .portal-session-row[aria-current='page'] .portal-session-title,
  .portal-sidebar [data-slot='group-chats-section'] [aria-current='page'] > span:last-child > span:first-child > span:first-child { font-weight: 400; }
  .portal-sidebar .portal-session-row[aria-current='page'] { --portal-sidebar-meta: var(--hui-meta-active); }
  /* Heading counts are plain grey text at the row's end, level with the rows' times; no badge. */
  .portal-sidebar .portal-section-count {
    min-width: 0;
    padding: 0 0.25rem 0 0;
    background: none;
    color: var(--hui-muted);
    font-size: var(--hui-text-small);
    font-weight: 400;
  }

  /* ───── Details panel (Overview) ───── */
  /* Text 16px from the panel's edges, row hovers 8px. */
  .portal-overview { --overview-outer: 0.5rem; --overview-inset: 0.5rem; padding-top: 1rem; }
  .portal-overview { --portal-text-secondary: var(--hui-muted); --portal-raw-green: var(--hui-online); --portal-weight-medium: 400; }
  .portal-overview-inner { margin-block: 0 auto; gap: 1.25rem; }
  .portal-overview-agent { gap: 0.75rem; }
  /* Sections match the side lists: 13px grey label, its rows right under it, 20px between
     sections. The fixed label height keeps sections with and without a "+" on the same rhythm. */
  .portal-overview-section { gap: 0.25rem; }
  .portal-overview-section-label { min-height: 1.5rem; padding-block: 0; }
  :is(.portal-overview-section-label, .portal-overview-section-title, .portal-overview-empty, .portal-overview-add:not(:hover)) { color: var(--hui-muted); }
  .portal-overview-empty { min-height: 1.5rem; font-size: var(--hui-text-small); }
  .portal-overview-orb { width: 4rem; height: 4rem; box-shadow: none; }
  .portal-overview-name { font-size: 1.125rem; font-weight: 500; line-height: 1.3; }
  :is(.portal-overview-card, .portal-overview-screen) { padding-block: 0; background: transparent; }
  /* The card clips at its own larger radius, which cut the last row's bottom corners differently. */
  .portal-overview-card { overflow: visible; }
  .portal-overview-row { border-radius: var(--hui-radius-control); }
  .portal-overview-row-meta { font-weight: 400; }
  .portal-overview-heading-link { color: var(--hui-muted); }
  .portal-overview-heading-link:is(:hover, :focus-visible) { color: var(--hui-ink); text-decoration: none; }
  /* Like the sidebar's heading counts: plain text on the panel's right text edge. A group's
     Members heading wraps label and count, so the wrapper fills the row up to its "+". */
  .portal-overview-section-lead:has(> .portal-overview-count) { flex: 1; }
  .portal-overview-count {
    margin-inline-start: auto;
    padding: 0;
    background: none;
    color: var(--hui-muted);
    font-family: inherit;
    font-size: var(--hui-text-small);
    font-weight: 400;
    font-variant-numeric: tabular-nums;
  }
  /* The heading's "+" already does this. */
  .portal-overview-new-routine { display: none; }
  .portal-overview-review { height: var(--hui-control-size); }
  .portal-overview-review { background: var(--hui-control); color: var(--hui-ink); }
  .portal-overview-review:hover { background: var(--hui-control-hover); }
  /* The glyph, not its button, ends on the text edge. */
  .portal-overview-add { margin-inline-end: -0.25rem; }
  .portal-overview-add > svg { width: var(--hui-icon-size); height: var(--hui-icon-size); }

  /* The Overview-only panel's floating "+" is the Chats panel's header control, not a chip. */
  .portal-panel-floating-tools .portal-simple-panel-toggle {
    inline-size: var(--hui-control-size); block-size: var(--hui-control-size); border: 0; border-radius: var(--hui-radius-control);
    background: transparent; box-shadow: none; color: var(--hui-ink);
    &:hover { background: var(--hui-hover); }
    svg { width: var(--hui-icon-size); height: var(--hui-icon-size); }
  }
  /* The same "+" in the tab row, once the panel has tabs. */
  [data-slot='portal-panel-new-tab'] > svg { width: var(--hui-icon-size); height: var(--hui-icon-size); }

  /* ───── Pages and Settings ─────
     Flat rows on the canvas with a hairline between them, 28px controls, a serif page title. */
  --portal-column-page: 60rem;

  &:not([data-portal-density='compact']) { --portal-settings-row-pad: 1rem; }

  [data-page-surface] { --portal-weight-medium: 400; --portal-weight-semibold: 500; }
  [data-page-surface] :is(.portal-page-header-title, .portal-page-header-name) > h1 {
    font-family: var(--hui-font-title);
    font-weight: 400;
    letter-spacing: -0.01em;
    line-height: 1.25;
  }
  /* Settings titles stay sans. */
  [data-page-surface] [data-slot='overlay-main'] :is(.portal-page-header-title, .portal-page-header-name) > h1 {
    font-family: var(--portal-font-body);
    font-size: 1.25rem;
    font-weight: 500;
  }
  .portal-page-hero,
  .settings-agent-link::before { display: none; }

  /* Tabs: ink underline on the current one, no rule until the bar is pinned. */
  :is(.portal-page-tabs, .portal-page-tabs-list) { gap: 1.625rem; }
  .portal-page-tabs { border-bottom-color: transparent; }
  .portal-page-sticky-bar:not([data-pinned], [data-title-visible]) { --portal-page-bar-divider: transparent; }
  .portal-page-tabs-indicator { height: 1.5px; }
  /* The line ends 14.5px below the label's middle. Hermes hangs it off
     the 48px bar's bottom edge, so the strip itself gets shorter and sits centered in the bar. */
  .portal-page-tabs:not([data-variant='segmented']) {
    min-height: 3rem;
    > .portal-page-tabs-list {
      height: 1.625rem;
      align-self: center;
      > [role='tab'] { height: 100%; }
    }
  }

  /* Lists and settings groups lose their card. */
  [data-page-surface] :is(.portal-card:not([data-bleed='false']), .global-settings-card, .global-settings-disclosure, .agent-settings-card, .agent-settings-instructions),
  [data-page-surface] [data-slot='overlay-main'] :is(.global-settings-disclosure, .discovery-theme-controls) { padding-block: 0; background: transparent; }
  /* Hermes stretches a first or last row's hover into its card's block padding. These cards have
     none and clip, so it cut the rounded corners off: the fill stays inside its own row. */
  [data-page-surface] .portal-row-bleed-hover::before { border-radius: var(--hui-radius-control); inset: 0 -0.75rem; }
  /* Routines' rows: clear of the rules between them, as in Connections. */
  [data-page-surface] .routines-row::before { inset-block: 0.25rem; }
  [data-page-surface] [data-tour='overlay-nav'] button[data-tour^='nav-'] { font-weight: 400; }

  /* Inbox: Routines' list. Hermes draws a narrower column of cards here; these are flat rows on the
     page's own edges with a rule between them, one line of preview, the unread dot under the time. */
  .inbox-body {
    /* The scroller clips, so it reaches past the text for the rows' hover, and by the scrollbar's gutter. */
    > div:has(> ul) {
      margin-inline: -0.75rem calc(-0.75rem - var(--portal-page-scrollbar-gutter));
      padding-inline: 0.75rem;
    }
    ul { max-width: none; gap: 0; padding: 0; }
    li + li { border-top: 1px solid var(--portal-stroke-divider); }
    li > [data-slot='row-button'] {
      position: relative;
      isolation: isolate;
      padding: var(--portal-settings-row-pad) 0;
      border-radius: 0;
      &, &:is(:hover, :focus-visible) { background: none; box-shadow: none; }
      &::before { content: ''; position: absolute; z-index: -1; inset: 0.25rem -0.75rem; border-radius: var(--hui-radius-control); }
      &:hover::before { background: var(--portal-surface-row-hover); }
      &:focus-visible::before { outline: var(--portal-focus-ring-width) solid var(--portal-focus-ring-color); outline-offset: -2px; }
      > span:first-child { position: absolute; inset: auto 0 calc(var(--portal-settings-row-pad) + 0.3125rem) auto; margin: 0; }
      > span:last-child {
        gap: 0.125rem;
        > span:first-child {
          line-height: 1.25rem;
          > .truncate { color: var(--hui-ink); font-size: var(--hui-text); font-weight: 400; }
          > .truncate.font-semibold { font-weight: 500; }
          > .ml-auto { color: var(--hui-muted); font-size: var(--hui-text-tiny); }
        }
        > span:last-child { padding-inline-end: 2rem; color: var(--hui-muted); line-height: 1rem; -webkit-line-clamp: 1; }
      }
    }
  }

  /* Agents page: the same list as Connections (see "Connections" below), so change both together.
     28px avatar, 14px gap, two 20px lines, 12px above and below, columns 40px apart, ruled rows. */
  .agent-directory {
    .agent-directory-header { margin-bottom: 2rem; }
    .portal-page-header-actions > div {
      gap: 0.5rem;
      /* Create agent is the page's one primary action. */
      > button[data-variant='secondary']:last-of-type {
        background-color: var(--dt-primary);
        color: var(--dt-primary-foreground);
        &:hover { background-color: var(--hui-ink-strong); }
      }
    }

    .agent-directory-sections { gap: 2rem; container: agent-directory / inline-size; }
    .portal-section, .agent-directory-group { gap: 0.25rem; }
    .portal-section:has(> .agent-directory-group) { gap: 1.25rem; }
    .portal-section-head > h2 { font-size: 0.9375rem; line-height: 1.25rem; }
    /* The count follows its label instead of floating at the far edge. */
    .portal-section-head { align-items: center; justify-content: flex-start; column-gap: 0.5rem; }
    .portal-section-trailing { margin-inline-start: 0; }

    .agent-directory-grid { gap: 0 2.5rem; }
    .agent-directory-card { gap: 0.875rem; padding: 0.75rem 0; }
    .agent-directory-card::before { inset: 0.25rem -0.5rem; border-radius: var(--hui-radius-control); }
    /* The focus ring follows the hover fill, clear of the avatar and the card's clipped edge. */
    .agent-directory-card:focus-visible { outline: none; }
    .agent-directory-card:focus-visible::before { outline: var(--portal-focus-ring-width) solid var(--portal-focus-ring-color); }
    /* The rule starts where the text does, and the last line of a section has none. */
    .agent-directory-card::after {
      content: '';
      position: absolute;
      inset: auto 0 0 2.625rem;
      height: 1px;
      background: var(--portal-stroke-divider);
      pointer-events: none;
    }
    .agent-directory-card:last-child::after { display: none; }
    @container agent-directory (min-width: 40.01rem) {
      .agent-directory-card:nth-child(odd):nth-last-child(2)::after { display: none; }
    }
    @container agent-directory (max-width: 40rem) {
      .agent-directory-grid { grid-template-columns: minmax(0, 1fr); }
    }
    .agent-directory-card > .portal-agent-orb { width: var(--hui-control-size) !important; height: var(--hui-control-size) !important; } /* beats its inline 50px */
    .agent-directory-card-copy { gap: 0; }
    .agent-directory-card-name { line-height: 1.25rem; }
    .agent-directory-card-meta { color: var(--hui-muted); font-size: var(--hui-text-small); line-height: 1.25rem; }
    /* At rest a cell is only avatar and text; the chevron comes with the hover fill. */
    .agent-directory-card:not(:hover, :focus-visible) .agent-directory-card-chevron { opacity: 0; }

    /* AI accounts & keys has no avatar, so its text starts on the section label's edge. */
    .agent-directory-shared-row { gap: 1rem; padding: 0.75rem 0; }
    .agent-directory-settings-link { font-size: var(--hui-text-small); line-height: 1.25rem; }
  }

  /* Segmented: 28px, no inset or gaps, each segment as wide as its label plus
     12px a side, all labels in full ink. No track: the strip sits on the page like a line of tabs
     and only the picked segment fills, so a dialog's or menu's surface needs no matching tint.
     The one look for every pick-one strip, whatever its markup. The Filters' strips are the
     exception and take a track (the \`&:is(...)\` rule below). */
  :is(
    [data-slot='segmented-control'],
    .portal-page-tabs[data-variant='segmented'] .portal-page-tabs-list,
    .portal-overview-item-filters,
    .discovery-theme-modes,
    .conn-status-chips,
    .conn-filter-status
  ) {
    width: fit-content;
    max-width: 100%;
    min-height: var(--hui-control-size);
    block-size: auto;
    gap: 0;
    padding: 0;
    border-radius: var(--hui-radius-control);
    background-color: transparent;
    box-shadow: none;
    grid-auto-columns: max-content;

    > :is(button, label) {
      height: var(--hui-control-size);
      min-height: 0;
      padding: 0 0.75rem;
      border: 0;
      border-radius: var(--hui-radius-control);
      background-color: transparent;
      box-shadow: none;
      color: var(--hui-ink);
      font-size: var(--hui-text);
      font-weight: 400;
      line-height: 1.25rem;
      white-space: nowrap;
    }
    > :is(button, label):hover { background-color: var(--hui-hover); color: var(--hui-ink); }
    > :is([aria-pressed='true'], [aria-selected='true'], [aria-checked='true'], :has(:checked)) {
      &, &:hover { background-color: var(--hui-picked); box-shadow: none; }
    }
    /* Counts: plain quieter text, no badge. */
    > button > :is(.conn-filter-count, .portal-page-tab-count),
    > .portal-overview-filter-chip > span { padding: 0; background: transparent; color: inherit; opacity: 0.65; }
    /* The Filters' Status strips (Connections and its tools list) are the exception: on a menu they
       take a tab track: one 28px object with the pick a clear grey step above it. The track is
       one step off its canvas and the pick a strong step up; off the menu's fill those are the control grey and the
       palette's selected segment. */
    &:is(.conn-status-chips, .conn-filter-status) {
      background-color: var(--portal-surface-control);
      > :is([aria-pressed='true'], [aria-selected='true'], [aria-checked='true'], :has(:checked)) {
        &, &:hover { background-color: var(--hui-segment-picked); }
      }
    }
  }
  /* Settings' "Applies to" chips: the same pick, on separate keys, so no rim on either. */
  [data-slot='scope-chip'][data-slot='scope-chip'] {
    border-color: transparent;
    border-radius: var(--hui-radius-control);
    box-shadow: none;
    &:not([aria-pressed='true'], [data-active='true'], :hover) { background-color: transparent; }
    &:is([aria-pressed='true'], [data-active='true']) { background-color: var(--hui-picked); }
  }
  /* Under an overview section's heading, the list follows on the section's 6px gap, which a 28px
     strip needs more of: 8px here puts 14px under the strip, as on a plain list. */
  .portal-overview-item-filters { margin-block-end: 0.5rem; }
  /* The other counts lose their badge too: Settings' folding sections (already at the row's end),
     the applied-filter number in Connections' Filter button, and the Kanban title's total. */
  .global-settings-disclosure-count,
  .conn-filter-btn > .conn-filter-count,
  header > h1 + span.rounded-full.tabular-nums {
    min-width: 0;
    padding: 0;
    background: none;
    color: var(--hui-muted);
    font-size: var(--hui-text-small);
    font-weight: 400;
    font-variant-numeric: tabular-nums;
  }
  /* The review pane's strip fills its narrow column instead. */
  [data-slot='segmented-control'].w-full.w-full.w-full {
    width: 100%;
    grid-auto-columns: minmax(0, auto);
    > button { padding-inline: 0.5rem; }
  }

  /* Grey buttons have no outline, and nothing clickable is a pill. */
  :is(button, a)[data-size][data-variant]:is([data-variant='secondary'], [data-variant='outline'], [data-size='icon']):not(:focus-visible) {
    box-shadow: none !important;
  }
  :is(.conn-cta-btn, .conn-chip) { border-radius: var(--hui-radius-control) !important; }
  :is([data-slot='checkbox'], [data-slot='checkbox-mark'], .conn-check-mark),
  [data-slot$='checkbox-item'][data-state='unchecked']::before,
  [data-slot$='checkbox-item'][data-state='checked'] > span:last-child { border-radius: 4px !important; }

  /* Switches: a white knob 2px inside the track, blue when on and grey when off.
     The blue is fixed on purpose: switches don't follow the picked accent.
     The knob travels its own width, which fits both sizes (36×20 and 28×16). */
  [data-slot='switch'] {
    padding-inline: 1px; /* plus Hermes' 1px transparent border */
    border-color: transparent;
    &[data-state='unchecked'] { background: var(--hui-switch-off); }
    &[data-state='checked'] { background: var(--hui-switch-on); }
    [data-slot='switch-thumb'] {
      background: var(--hui-switch-knob);
      &[data-state='checked'] { translate: 100% 0; background: var(--hui-switch-knob-on); }
    }
  }
  /* The composer's voice menu draws its own switch from a span: the 28×16 size of the same. */
  .portal-composer-switch.sw {
    width: 1.75rem;
    height: 1rem;
    border: 0;
    background: var(--hui-switch-off);
    &::after { top: 2px; left: 2px; width: 0.75rem; height: 0.75rem; background: var(--hui-switch-knob); }
  }
  [aria-checked='true'] > .portal-composer-switch.sw {
    background: var(--hui-switch-on);
    &::after { transform: translateX(100%); background: var(--hui-switch-knob-on); }
  }

  /* ───── Dialogs, sheets and drawers: the page's 28px scale. Hermes draws them at 36–40px,
     and a card on a raised surface inverts (darker than its panel), so it lifts one step. */
  :is([data-slot='dialog-content'], [data-slot='notification-tray']) {
    --portal-surface-card: var(--hui-elevated-card);
    --portal-settings-card: var(--hui-elevated-card);
    --portal-welcome-card: var(--hui-elevated-card);
  }
  .agent-open-chat { height: var(--hui-control-size); padding-inline: 0.75rem; font-size: var(--hui-text); }
  /* Toolbar and row buttons: the same grey as the dropdown beside them. Hermes' dark fill is very
     specific (eight classes), hence the doubled attribute; plain-class twins cover Messaging. */
  :is(.conn-filter-btn, .conn-add-btn, .conn-cta-btn),
  :is(button, a)[data-size][data-variant][data-variant]:is(.conn-filter-btn, .conn-add-btn, .conn-cta-btn, .catalog-filter-btn:not(.is-filtered)) {
    background-color: var(--hui-control);
    color: var(--hui-ink);
    &:hover:not(:disabled) { background-color: var(--hui-control-hover); }
  }
  .conn-cta-btn { height: var(--hui-control-size); }
}
@media (hover: hover) and (pointer: fine) {
  :root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] { --portal-dialog-action-height: 1.75rem; }
  :root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] :is([data-page-surface], [data-slot='dialog-content'], .agent-sheet, .conn-sheet, [data-slot='notification-tray']) {
    :is(button, a)[data-size][data-variant]:is([data-size='default'], [data-size='lg'], [data-size='sm'], [data-size='xs']):not([data-variant='link'], [data-variant='text'], [data-variant='textStrong']) {
      min-height: var(--hui-control-size) !important;
      padding-inline: 0.75rem !important;
    }
    :is(button, a)[data-size]:is([data-size='icon'], [data-size='icon-sm'], [data-size='icon-compact']) { width: var(--hui-control-size); height: var(--hui-control-size); }
    :is([data-slot='input']:not([data-slot='input-group'] *), [data-slot='input-group'], [data-slot='select-trigger'], [data-slot='search-field'][data-variant='box']):not([data-field='bare']) {
      min-height: var(--hui-control-size) !important;
      padding-block: 0; /* Hermes' 6px a side makes a one-line field 34px, taller than the search box */
    }
    [data-slot='select-trigger'] { height: var(--hui-control-size); } /* some callers pin 32px, taller than the input beside it */
    :is(.conn-search, .conn-filter-btn, .conn-add-btn, .catalog-filter-btn, .plugin-install-action, .settings-home-search) {
      height: var(--hui-control-size) !important;
      min-height: var(--hui-control-size) !important;
    }
  }
  /* Model picker toolbar: as tall as the rows under it, focus ring on the border. */
  :root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] .mp-bar {
    gap: 0.25rem;
    padding: 0.375rem;
    :is(.mp-search, .mp-control) {
      height: var(--hui-control-size);
      min-width: 0;
      padding-inline: 0.5rem;
      border-radius: var(--hui-radius-control);
      font-size: var(--hui-text-small);
      font-weight: 400;
    }
    .mp-search { gap: 0.375rem; outline-offset: -1px; }
    .mp-search-input { font-size: var(--hui-text-small); }
    :is(.mp-search-icon, .mp-filter-trigger > svg) { width: var(--hui-icon-size-small); height: var(--hui-icon-size-small); }
  }
  /* Its Filter and provider menus: same 4px inset and 28px rows as every other menu. */
  :root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] .mp-menu {
    --mp-radius-menu: 12px;
    padding: 4px;
    &, .mp-sort-groups { gap: 0.5rem; }
    &.mp-provider-menu, .mp-section { gap: 0; }
    .mp-option { height: var(--hui-control-size); font-weight: 400; }
  }
}

/* Search fields: a borderless box, one step above the page,
   28px tall, 8px round, 13px grey hint. Hermes' underline variant has no box at all.
   On raised panels the fill lifts a step, or it would sink into them. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  --hui-search: var(--hui-raised);
  :is(.mp-bar, [data-slot='dialog-content'], [data-slot='popover-content'], [data-slot='notification-tray']) {
    --hui-search: var(--hui-elevated-field);
    --portal-surface-field: var(--hui-elevated-field);
    --portal-surface-select: var(--hui-elevated-field);
  }
  [data-slot='dialog-content'] [data-slot='select-trigger'] { padding-inline: 0.75rem 0.5rem; font-weight: 400; }
  /* Every other field is the same box: fill only, no inset shadow, a grey border on focus. */
  :is([data-slot='input']:not([data-slot='input-group'] *), [data-slot='input-group'], [data-slot='textarea'], [data-slot='select-trigger']):not([data-field='bare']) {
    --dt-input-inset: none;
    border-radius: var(--hui-radius-control);
    &:not([aria-invalid='true'], :has(> [aria-invalid='true'])) {
      &, &:hover { border-color: transparent; }
      &:is(:focus-visible, :focus-within, [data-state='open']) { border-color: var(--portal-stroke-strong); box-shadow: none; }
    }
    &::placeholder { color: var(--hui-muted); opacity: 1; }
  }
  [data-slot='textarea']:not([data-field='bare']) { padding: 0.5rem 0.75rem; }
  /* The device name beside an agent in the group pickers is plain grey text, no badge. */
  [data-slot='badge'][data-device-badge] {
    padding: 0;
    background: none;
    color: var(--hui-muted);
    font-size: var(--hui-text-small);
    font-weight: 400;
  }
  /* Picked agents in New group chat: removable badges. Hermes' Tip wrapper drops the Badge's
     classes and slot, so the bare buttons are styled from their row. The row keeps a badge's
     height while empty, so the first pick doesn't move the list. */
  [data-slot='group-picked'] {
    gap: 0.375rem;
    min-height: 1.5rem;
    button {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      max-width: 100%;
      height: 1.5rem;
      padding: 0 0.375rem 0 0.5rem;
      border-radius: var(--hui-radius-control);
      background: var(--hui-control);
      color: var(--hui-ink);
      font-size: var(--hui-text-small);
      line-height: 1;
      white-space: nowrap;
      > :last-child { flex: none; color: var(--hui-muted); }
      &:is(:hover, :focus-visible) { background: var(--hui-chip-hover); }
      &:is(:hover, :focus-visible) > :last-child { color: inherit; }
    }
  }
  :is([data-slot='search-field'][data-variant], .conn-search, .conn-tools-search, .settings-home-search, .mp-search) {
    border: 1px solid transparent;
    border-radius: var(--hui-radius-control);
    background: var(--hui-search);
    color: var(--hui-muted);
    opacity: 1;
    &:hover { border-color: transparent; background: var(--hui-search); }
    &:focus-within { border-color: var(--portal-stroke-strong); box-shadow: none; }
    > svg { color: var(--hui-muted); }
    input { font-size: var(--hui-text-small); }
    input::placeholder { color: var(--hui-muted); opacity: 1; }
  }
  :is([data-slot='search-field'][data-variant], .conn-search, .conn-tools-search, .settings-home-search) {
    gap: 0.625rem;
    min-height: var(--hui-control-size);
    padding: 0 0.5rem;
    font-size: var(--hui-text-small);
    > svg { width: var(--hui-icon-size); height: var(--hui-icon-size); }
    input { height: 1.625rem; }
  }
}

/* Menus and dropdowns: one 28px row everywhere. Hermes draws 32-44px, per menu.
   Two-line rows still grow past it. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  :is(
    [data-slot='dropdown-menu-item'], [data-slot='dropdown-menu-checkbox-item'],
    [data-slot='dropdown-menu-radio-item'], [data-slot='dropdown-menu-sub-trigger'],
    [data-slot='context-menu-item'], [data-slot='context-menu-checkbox-item'],
    [data-slot='context-menu-sub-trigger'], [data-slot='select-item'],
    [data-slot='popover-content'] [data-slot='command-item']
  ):not([data-model-picker-heading]) {
    min-height: var(--hui-control-size) !important; /* the model picker's own rule is more specific */
    padding-block: 0.25rem;
  }
  :is([data-slot='dropdown-menu-label'], [data-slot='select-label'], [data-slot='command-group'] [cmdk-group-heading]):not([data-model-picker-heading]) {
    padding: 0.375rem 0.625rem 0.25rem;
    font-size: var(--hui-text-small);
    text-transform: none; /* groups in sentence case, not an uppercase caption */
  }
  /* The rule between groups is inset to the row text and visible on the fill. */
  :is([data-slot='dropdown-menu-separator'], [data-slot='select-separator'], [data-slot='command-separator']) {
    margin-inline: 0.625rem;
    background: var(--hui-menu-rule);
  }
  [data-slot='dropdown-menu-shortcut'] { color: var(--hui-ink-faint); }
  /* The badges in these menus — a model's variant, its effort, its context budget — are a
     soft neutral pill: grey ink on a 6% white veil, no border, no tracked-out capitals. Hermes
     paints the filled one near-black (#171717) and the setting one as an outlined box, so both
     read as holes punched in the row. The veil rather than a solid fill keeps the pill a step
     above whichever row it sits on, hover included. [M, inspiration/95368.png] */
  :is(
    [data-slot='dropdown-menu-content'], [data-slot='dropdown-menu-sub-content'],
    [data-slot='context-menu-content'], [data-slot='select-content'], [data-slot='popover-content']
  ) [data-slot='badge']:is([data-variant='muted'], [data-variant='outline']) {
    height: 1.25rem;
    padding-inline: 0.5rem;
    gap: 0.25rem;
    border: 0;
    border-radius: 999px;
    background: var(--hui-hover);
    color: var(--hui-pill-ink);
    font-size: var(--hui-text-tiny);
    font-weight: 400;
    letter-spacing: 0;
    line-height: 1;
  }
  /* Still eight whole rows before a select scrolls. */
  [data-slot='select-content'] { max-height: min(calc(8 * 1.75rem + 10px), var(--radix-select-content-available-height, 100dvh)); }

  /* New chat's agent picker holds no checked row, so its end needs no room for a check. */
  .new-session-option { padding-inline-end: 0.625rem; }

  /* Menus Hermes builds by hand. */
  :is(.msg-filter-popover, .portal-tab-overflow-menu) { padding: 4px; }
  .msg-filter-options { gap: 0; }
  .msg-filter-option { height: var(--hui-control-size); padding-block: 0.25rem; }
  .conn-filter-area-option { min-height: var(--hui-control-size); padding-block: 0.25rem; }
  :is(.portal-tab-overflow-row, .portal-tab-overflow-close-all) { min-block-size: 1.75rem; }

  /* The composer's \`/\`, \`@\` and \`:\` list: the menus' surface, rim, inset and rows. Hermes draws it as
     a frosted glass card in the transcript's larger type, with a tiny uppercase caption over it. */
  [data-slot='composer-completion-drawer'] {
    padding: 4px;
    border: 0;
    border-radius: var(--portal-radius-card);
    background: var(--portal-surface-floating) !important; /* the HUD window's own rule is !important */
    box-shadow: var(--portal-shadow-floating);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    font-size: var(--hui-text);
    > button {
      min-height: var(--hui-control-size);
      gap: 0.625rem;
      padding: 0.25rem 0.625rem;
      border-radius: var(--portal-radius-control);
      &:hover, &[data-highlighted] { background: var(--portal-surface-floating-hover); }
      > span:first-child { color: var(--hui-muted); }
      > span.flex-1 { font-size: var(--hui-text-small); color: var(--hui-muted); }
    }
    /* Group labels, as in every other menu. */
    > div.uppercase {
      padding: 0.375rem 0.625rem 0.25rem;
      font-size: var(--hui-text-small);
      font-weight: 400;
      letter-spacing: 0;
      text-transform: none;
      color: var(--hui-muted);
    }
  }
  &.dark [data-slot='composer-completion-drawer'] { border: 1px solid var(--portal-stroke-floating-menu); }
}

/* Every dialog: 20px padding, 16px between blocks, a 16px title, and a plain grey Cancel as tall as
   the action beside it. Hermes pads and spaces them 24px. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  --dialog-body-padding: 1.25rem;
  --dialog-body-gap: 1rem;
  [data-slot='dialog-title'] { font-size: 1rem; font-weight: 600; line-height: 1.4; letter-spacing: -0.01em; }
  [data-slot='dialog-description'] { color: var(--hui-muted); font-size: var(--hui-text-small); line-height: 1.45; }
  [data-slot='dialog-footer']:not([data-divider]) { padding-top: 0.25rem; }
  [data-slot='dialog-content'] [data-slot='dialog-footer'] :is(button, a)[data-size][data-variant='ghost'] {
    padding-block: 0;
    &:not(:focus-visible) { box-shadow: none; }
  }
}

/* The updates dialog (app and backend). Its pitch, progress and waiting views borrow the welcome
   page's 640px column, 64px rows and mono small print; here they are an ordinary small dialog. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  @media (min-width: 640px) {
    [data-slot='dialog-content'].updates-portal-dialog { inline-size: min(28rem, 100vw - 2rem); }
  }
  .discovery-welcome.updates-portal {
    --discovery-welcome-inset: 0px; /* with a unit: Hermes uses it in calc() */
    gap: 1rem;
    padding: var(--dialog-body-padding);

    .discovery-welcome-heading { gap: 0.25rem; padding-inline-end: 1.5rem; } /* clear of the × */
    .discovery-welcome-card { padding: 0.25rem 0.75rem; border-radius: var(--hui-radius-control); }
    .updates-portal-row {
      gap: 0.75rem;
      min-block-size: 0;
      padding-block: 0.5rem;
    }
    .discovery-welcome-place-text { gap: 0; }
    .discovery-welcome-place-name { font-size: var(--hui-text-small); line-height: 1.25rem; }
    .discovery-welcome-place-line { color: var(--hui-muted); font-family: inherit; font-size: var(--hui-text-tiny); font-weight: 400; line-height: 1rem; }
    .discovery-welcome-place-meta { display: none; } /* 01, 02… beside each change */
    .updates-portal-state { font-size: var(--hui-text); }
    .updates-portal-row[data-current] .updates-portal-state { color: var(--hui-muted); }
    .discovery-welcome-footnote:not(.updates-portal-link) { color: var(--hui-muted); }
    .discovery-welcome-footnote { font-family: inherit; font-size: var(--hui-text-tiny); font-weight: 400; line-height: 1rem; }

    [data-slot='progress'] {
      height: 4px;
      background: var(--hui-pressed);
      > div { background: var(--portal-raw-accent); }
    }

    /* Buttons close the dialog at its end, the main one last; the release notes link goes above
       them and "Update now anyway" at the far start. */
    .discovery-welcome-actions {
      order: 1;
      flex-direction: row-reverse;
      align-items: center;
      gap: 0.5rem;
      > [data-variant='text'] { margin-inline-end: auto; }
    }
    .discovery-welcome-action[data-size] { border-radius: var(--hui-radius-control); font-weight: 500; }
  }

  /* Its other views (checking, failed, terminal command, up to date) pad 32px on the × side only,
     which sets their centered text off center. */
  [data-slot='dialog-content'] > .p-0 > .grid.px-6.pb-6.pr-8 {
    gap: 1rem;
    padding: var(--dialog-body-padding);
    /* Plain messages start at the edge like every other dialog, without the big glyph. */
    > .flex-col:has(> [data-slot='dialog-title']) {
      align-items: flex-start;
      gap: 0.25rem;
      padding-inline-end: 1.5rem;
      > :is([data-slot='dialog-title'], [data-slot='dialog-description']) { text-align: start; }
      > :is(svg, .codicon) { display: none; }
    }
    > button[data-size='lg'] { justify-self: end; }
    /* Up to date, or the check failed: logo beside name and version, the status as a card, then the
       build details as plain rows on the dialog's edges. */
    > .items-center:has(> span > img) {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 0.75rem;
      padding: 0 1.5rem 0 0;
      text-align: start;
      > span { width: 2.5rem; height: 2.5rem; }
      p.mt-1 { margin-top: 0; }
      > :nth-child(n + 3) { grid-column: 1 / -1; } /* the restart or reinstall notice */
    }
    > .rounded-xl.border {
      padding: 0.75rem;
      border-radius: var(--hui-radius-control);
      font-size: var(--hui-text-small);
      line-height: 1.25rem;
      &:not(.text-destructive) { border-color: transparent; background: var(--hui-elevated-card); }
      p.mt-1 { margin-top: 0; }
      .mt-3 { margin-top: 0.5rem; }
      .mt-3 > :is([data-variant='text'], [data-variant='textStrong']) {
        color: var(--hui-muted);
        font-size: var(--hui-text-tiny);
        font-weight: 400;
        text-decoration: none;
        &:hover { color: var(--hui-ink); }
      }
    }
    > dl {
      gap: 0.375rem;
      padding: 0;
      border: 0;
      background: none;
      font-size: var(--hui-text-small);
      line-height: 1.25rem;
      dt { flex: none; }
      dd { word-break: normal; overflow-wrap: anywhere; text-align: end; } /* a path wraps whole, not mid-word */
      :is(dd.font-mono, dd .font-mono) { line-height: inherit; }
    }
    /* A failed update: Try again last, Not now before it, the report under both. */
    > .grid:has(> button[data-size='lg'] + button[data-variant='text']) {
      display: flex;
      flex-flow: row-reverse wrap;
      align-items: center;
      gap: 0.75rem;
      > .grid { flex: 1 0 100%; }
    }
  }
}

/* New agent and Edit agent: one narrow column, every row on the same two edges. Hermes draws them
   768px wide with the avatar picker in an outlined box of its own, capped at 304px inside it.
   The dialog has no name of its own, so it's matched on its width class (AGENT_DIALOG_CLASS). */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] [data-slot='dialog-content'][class*='min(48rem,calc(100vw'] {
  --dialog-body-gap: 1.25rem;
  @media (min-width: 640px) { max-width: min(34rem, calc(100vw / var(--browser-ui-scale, 1) - 2rem)); }

  > div > .grid { gap: 1rem; }
  /* Label over field over hint: ink, then grey, both 13px. */
  .grid > label.font-medium { color: var(--hui-ink); font-size: var(--hui-text-small); line-height: 1.4; }
  .grid > label.font-medium ~ .text-sm { font-size: var(--hui-text-small); line-height: 1.4; }

  /* The picker sits straight on the dialog, as wide as the fields. */
  .grid.border:has(> [data-slot='segmented-control']):not([data-slot]) {
    gap: 1rem;
    padding: 0;
    border: 0;
  }
  [data-slot='bot-orb-picker-frame'] { max-width: none !important; } /* beats its inline 19rem */
  .portal-orb-mask-row { margin-inline-start: -4px; } /* the dots, not their tiles, meet the edge */
  /* Three and a half rows, so the cut row says there is more. */
  .portal-orb-grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    max-height: 7.875rem;
    padding: 2px;
    border: 0;
    border-radius: 0;
    background: none;
  }

  /* Advanced: the same box as a dropdown, label at the start and chevron at the end, not centered
     underlined text. The chevron points down, then up once open; Hermes draws it pointing right. */
  > div > .grid > button[data-size='inline'][data-variant='text'] {
    width: 100%;
    height: var(--hui-control-size);
    justify-content: space-between;
    padding: 0 0.5rem 0 0.75rem;
    border: 1px solid transparent;
    border-radius: var(--hui-radius-control);
    background: var(--portal-surface-select);
    color: var(--hui-ink);
    font-size: var(--hui-text);
    font-weight: 400;
    &, &:hover { text-decoration: none; }
    &:hover { background: var(--hui-control); }
    > :first-child {
      order: 1;
      width: 1rem;
      height: 1rem;
      font-size: 1rem !important; /* beats its inline 12px */
      opacity: 0.6;
      rotate: 90deg;
      &.rotate-90 { rotate: 270deg; }
    }
  }
  /* What it opens follows as more of the same form, not a card inside the dialog. */
  [data-slot='advanced-profile-frame'] { padding: 0; border: 0; border-radius: 0; }

  /* The pinned footer runs edge to edge, with no rule over it. */
  [data-slot='dialog-footer'][data-divider] {
    margin-inline: calc(-1 * var(--dialog-body-padding, 1.5rem));
    padding: 1rem var(--dialog-body-padding, 1.5rem);
    border: 0;
  }
}

/* Agent color swatches, here and in agent settings: 20px dots on 28px tiles set edge to edge, and
   the picked one gets a soft grey tile instead of a white ring. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  /* No ring on any avatar or swatch. Avatars also lose their white backing, which showed as a
     light fringe round the edge, and the composer's voice avatar its outer ring. */
  --portal-orb-ring: transparent;
  .portal-agent-orb { background-color: transparent; }
  /* A rounded overflow clip cuts the artwork and its tint separately, so the edge pixels miss part
     of the tint and read as a pale outline. clip-path cuts the finished picture once. The voice
     avatar is left out: it animates its border-radius. */
  .portal-agent-orb:not(.portal-voice-avatar > *) {
    border-radius: 0;
    clip-path: circle(50%);
    > .portal-agent-orb-photo { border-radius: 0; }
  }
  /* Stacked group avatars: no cutout border between faces. */
  [data-portal-group-header] .portal-group-header-orb { border: 0; background: transparent; }
  .portal-overview-orb-group .portal-overview-orb { border: 0; }
  [data-avatar-stack] > .rounded-full { box-shadow: none; }
  [data-portal-composer] .portal-voice-avatar > .portal-agent-orb { box-shadow: none; }
  /* The picked artwork sits on the same soft tile as the picked color. */
  .portal-orb-grid-item {
    border-color: transparent;
    border-radius: var(--hui-radius-control);
    &[aria-pressed='true'] { border-color: transparent; background: var(--hui-picked); }
  }
  .portal-orb-mask-row { gap: 0; }
  .portal-orb-mask-btn {
    width: var(--hui-control-size);
    height: var(--hui-control-size);
    border-radius: var(--hui-radius-control);
    &::before { width: 1.25rem; height: 1.25rem; }
    &:hover:not(:disabled) { background: var(--hui-hover); }
    &[aria-pressed='true'] { &, &:hover { background: var(--hui-picked); box-shadow: none; } }
  }
}

/* The device dropdown (Remote, and every machine row's ⋮): one menu, not a settings card. Its
   anatomy is a 4px inset, 28px rows at regular weight, a sentence-case label over each group and a
   visible rule between them. Hermes draws 36px semibold rows, 15px padding and 12px gaps, and its
   rules are #2a2a2a on a #2a2a2a fill, so the groups read as empty space. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] .portal-device-menu-popover {
  --portal-device-row: 1.75rem;
  --portal-device-menu-radius: var(--portal-radius-card);
  border-color: var(--portal-stroke-floating-menu);
  background: var(--portal-surface-floating);
}
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] .portal-device-menu {
  gap: 0;
  padding: 4px;

  .portal-device-menu-head { padding: 2px 6px 4px; }
  .portal-device-menu-title { font-size: var(--hui-text); font-weight: 500; }

  .portal-device-detail { padding-inline: 6px; }
  .portal-device-detail-label,
  .portal-device-detail-value { font-size: var(--hui-text-small); }
  .portal-device-detail-value { font-weight: 400; }

  .portal-device-divider {
    margin-block: 4px;
    margin-inline: 6px; /* the rule starts where the labels do, one step in from the row fill */
    background: var(--hui-menu-rule);
  }
  .portal-device-group-label {
    padding: 0.375rem 0.375rem 0.125rem;
    font-size: var(--hui-text-small);
  }

  .portal-device-action {
    width: 100%;
    margin-inline: 0;
    padding-inline: 0.375rem;
    border-radius: var(--portal-radius-control);
    gap: 0.625rem;
    font-weight: 400;
    &:hover:not(:disabled) { background: var(--portal-surface-floating-hover); }
  }
}

/* The bell's tray: the same menu as the device dropdown above. Hermes draws a card inside a card, a
   white primary button and an "Open ›" link per row; here each item is one flat two-line row that
   opens wherever you click it, and the actions under the rule are plain 28px menu rows. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] .discovery-tray[data-slot='notification-tray'] {
  gap: 0;
  inline-size: 24.5rem; /* Hermes' own one-line descriptions fit without wrapping */
  padding: 4px;
  border: 1px solid var(--portal-stroke-floating-menu);
  border-radius: var(--portal-radius-card);
  background: var(--portal-surface-floating);

  /* Everything starts on one edge, 8px into the rows. */
  > :is(.discovery-tray-title, .discovery-tray-empty, .discovery-welcome-footnote) { padding: 0.375rem 0.5rem; }
  .discovery-tray-title { font-size: var(--hui-text); font-weight: 500; }

  .discovery-tray-items {
    padding: 0;
    border-radius: 0;
    background: none;
    > li + li::before { display: none; }
  }
  .discovery-tray-card {
    flex-wrap: nowrap;
    gap: 0.625rem;
    min-block-size: 0;
    padding: 0.375rem 0.5rem;
    border-radius: var(--portal-radius-control);
    /* The × is absolute, so the row keeps its 24px and a gap free. */
    &:has(.discovery-tray-card-clear) { padding-inline-end: 2.25rem; }
    /* The keyboard's row fills like a menu's active row instead of ringing the word "Open", which
       Hermes focuses each time the tray opens. */
    &:is(:hover, :has(.discovery-tray-card-action:focus-visible)) {
      background: var(--portal-surface-floating-hover);
      :is(.discovery-welcome-place-line, .discovery-tray-card-action) { color: var(--hui-welcome-ink); }
    }
  }
  .discovery-tray-card .discovery-welcome-place-text { flex: 1 1 0; gap: 0; }
  .discovery-tray-card-title { font-size: var(--hui-text-small); font-weight: 400; line-height: 1.25rem; }
  .discovery-tray-card .discovery-welcome-place-line { font-size: var(--hui-text-tiny); font-weight: 400; line-height: 1rem; }
  .discovery-tray-card .discovery-welcome-glyph { margin-block-start: 0.125rem; }

  .discovery-tray-card-action[data-size] {
    position: static;
    font-size: var(--hui-text-tiny);
    font-weight: 400;
    color: var(--hui-muted);
    text-decoration: none;
    &:focus-visible { outline: none; box-shadow: none; }
    &::after { content: ''; position: absolute; inset: 0; border-radius: inherit; }
    .discovery-check-in-chevron { display: none; }
  }
  .discovery-tray-card-clear {
    z-index: 1; /* above the action's row-wide hit area */
    inset-block-start: calc(50% - 0.75rem);
    inset-inline-end: 0.375rem;
    border-radius: 6px;
    color: var(--hui-muted);
    &:hover { background: var(--hui-pressed); color: var(--hui-ink); }
  }

  .discovery-welcome-actions {
    flex-direction: column;
    flex-wrap: nowrap;
    gap: 0;
    margin-block-start: 4px;
    padding: 4px 0 0;
    position: relative;
    &::before {
      content: '';
      position: absolute;
      inset-block-start: 0;
      inset-inline: 0.5rem;
      block-size: 1px;
      background: var(--hui-menu-rule);
    }
    /* The doubled attributes outrank the dialogs' 28px button rule and Hermes' primary fill. */
    > button[data-size][data-size][data-variant][data-variant] {
      justify-content: flex-start;
      min-height: var(--hui-control-size) !important;
      padding: 0 0.5rem !important;
      border-radius: var(--portal-radius-control);
      background: none;
      color: var(--hui-ink);
      font-size: var(--hui-text-small);
      font-weight: 400;
      &:not(:focus-visible) { box-shadow: none; }
      &:hover { background: var(--portal-surface-floating-hover); }
    }
  }
  .discovery-welcome-footnote { font-size: var(--hui-text-tiny); font-weight: 400; }
}

/* ───── Connections: a directory of rows ─────
   Apps and Messaging share this markup, so both tabs get it. The Agents page copies its rows. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  .conn-notices p { font-size: var(--hui-text-small); color: var(--hui-muted); }
  /* "Connections stay on this computer…": one quiet line, its action a link, not a banner. */
  .conn-notices p:has(> button) {
    gap: 0.375rem;
    > button {
      flex: none;
      height: auto;
      padding: 0;
      border-radius: 0;
      font-size: inherit;
      line-height: inherit;
      &, &:hover { background: none; }
    }
  }
  .conn-title { font-family: var(--hui-font-title); font-weight: 400; letter-spacing: -0.01em; line-height: 1.25; }

  .conn-sections { gap: 2rem; }
  .conn-section { gap: 0.25rem; }
  .conn-section .portal-section-head { align-items: center; }
  .conn-section .portal-section-head > h2 { font-size: 0.9375rem; line-height: 1.25rem; }
  /* "See all 16" reads as "Show all →": plain ink, no underline. */
  .conn-section-link {
    color: var(--hui-ink);
    font-weight: 400;
    &, &:hover { text-decoration: none; }
    &:hover { color: var(--hui-ink-strong); }
  }
  :is(.portal-section-trailing, .conn-card-tools > div) > .conn-section-link {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    line-height: 1.25rem;
    &::after {
      content: '';
      width: 1rem;
      height: 1rem;
      background: currentColor;
      mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 12h16M14 6l6 6-6 6'/%3E%3C/svg%3E") center / contain no-repeat;
    }
  }

  /* A row: 28px logo, 14px gap, two 20px lines, 12px above and below, columns 40px apart. */
  .conn-grid.conn-grid { gap: 0 2.5rem; }
  .conn-app-row.conn-app-row { min-height: 0; gap: 0.75rem; padding-block: 0.75rem; }
  .conn-app-row.conn-app-row::before { inset: 0.25rem -0.5rem; }
  .conn-app-trigger.conn-app-trigger { gap: 0.875rem; }
  /* The rule starts where the text does, and the last line of a section has none. */
  .conn-app-row::after {
    content: '';
    position: absolute;
    inset: auto 0 0 2.625rem;
    height: 1px;
    background: var(--portal-stroke-divider);
    pointer-events: none;
  }
  .conn-app-row:last-child::after { display: none; }
  @container conn-sections (min-width: 40.01rem) {
    .conn-app-row:nth-child(odd):nth-last-child(2)::after { display: none; }
  }
  .conn-app-text { gap: 0; }
  .conn-app-name { font-weight: 400; line-height: 1.25rem; }
  .conn-app-desc { color: var(--hui-muted); line-height: 1.25rem; -webkit-line-clamp: 1; }
  /* Opening the row leads to the same action, so its button waits for the pointer or the keyboard
     and the list stays quiet. A connect in progress (disabled) keeps showing. */
  @media (hover: hover) and (pointer: fine) {
    .conn-app-row:not(:hover, :focus-within) .conn-cta-btn:not(:disabled) { opacity: 0; }
  }

  /* The logo is the tile: no second box behind it. */
  .conn-logo-tile { width: var(--hui-control-size); height: var(--hui-control-size); border-radius: 7px; background: none; }
  .conn-logo-mark { border-radius: 7px; }
  /* Hermes draws its built-in glyphs on a 16% tint of their own colour, which loses Slack, Jira and
     other dark marks on a dark page. The tiles are white. Single-colour marks carry no inline
     colour, so they take this near-black; the rest keep their own. */
  .conn-logo-mark:has(> svg) {
    background-color: #ffffff !important; /* beats the inline tint */
    color: #191919;
    > svg { width: 66%; height: 66%; }
  }
  .conn-skeleton-tile { width: var(--hui-control-size); height: var(--hui-control-size); border-radius: 7px; }
  .conn-skeleton-cta { display: none; }

  /* ── The app drawer: an item page in a narrower column. Canvas, not a raised grey, so
     its cards can sit one step up. ── */
  .conn-sheet {
    --portal-surface-elevated: var(--hui-canvas);
    --portal-settings-card: var(--hui-drawer-card);
    --portal-surface-card: var(--hui-drawer-card);
    border-color: var(--portal-stroke-hairline);
  }
  .conn-sheet.conn-sheet { width: min(32rem, 100vw); }
  .conn-sheet-header { padding: 1rem 1.5rem 1.25rem; }
  .conn-sheet-body { padding: 0 1.5rem 1.5rem; }
  :is(.conn-sheet-close, .conn-sheet-menu) { width: var(--hui-control-size); height: var(--hui-control-size); }
  .conn-sheet-close { margin-inline-start: -0.375rem; } /* the glyph, not its button, meets the edge */
  .conn-sheet-menu { margin-inline-end: -0.375rem; }
  .conn-sheet-logo {
    width: 2.75rem;
    height: var(--hui-bar-height);
    border: 1px solid var(--portal-stroke-hairline);
    border-radius: 10px;
    background: none;
    .conn-logo-mark { width: 2rem; height: 2rem; border-radius: 7px; }
  }
  .conn-sheet-heading { gap: 0; }
  :is(.conn-sheet-title, .msg-sheet-title) { font-size: 1.25rem; line-height: 1.5rem; letter-spacing: -0.01em; }
  :is(.conn-sheet-subtitle, .msg-sheet-desc) { color: var(--hui-muted); font-size: var(--hui-text); line-height: 1.25rem; }

  .conn-card { padding: 0.75rem 1rem; }
  .conn-card :is(h3 + p) { margin-top: 0; font-size: var(--hui-text-small); line-height: 1.25rem; color: var(--hui-muted); }
  .conn-sheet-section-title { font-size: var(--hui-text); font-weight: 500; line-height: 1.25rem; }
  .conn-primary { width: auto; height: var(--hui-control-size); font-weight: 500; }
  /* Sign in: text with its button at the row's end. */
  .conn-card-signin { grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 1rem; }

  /* Tool permissions: the heading sits on the page and only the list is a card. */
  .conn-card-tools {
    margin-top: 0.75rem;
    padding: 0;
    background: none;
    .conn-sheet-section-title { font-size: 0.9375rem; }
    > ul { margin-top: 0.75rem; padding-inline: 1rem; border-radius: var(--hui-radius-card); background: var(--portal-settings-card); }
    > ul > li { padding-block: 0.625rem; }
    > ul > li p { line-height: 1.25rem; }
    > ul > li p:first-child { font-weight: 400; }
    > p { margin-top: 0.75rem; }
  }

  /* Removing an account or disconnecting: a plain card, and the only red is the button that does it.
     Hermes asks for that red, but its own primary-button rule paints over it. Cancel comes first,
     the action last, both at the card's end. */
  .conn-inline-danger {
    gap: 0;
    padding: 0.75rem 1rem;
    border: 0;
    background: var(--portal-settings-card);
    > p { margin-top: 0; color: var(--hui-muted); font-size: var(--hui-text-small); line-height: 1.25rem; }
    .conn-sheet-actions { margin-top: 0.75rem; }
  }
  :is(.conn-inline-danger, .conn-disconnect-modal) .conn-sheet-actions {
    flex-direction: row-reverse;
    justify-content: flex-start;
    > button[data-size][data-variant] { font-size: var(--hui-text); font-weight: 400; }
    > button[data-size][data-variant='default'] {
      background-color: var(--portal-surface-danger-solid);
      color: #ffffff;
      &:hover { background-color: color-mix(in srgb, var(--portal-surface-danger-solid) 88%, #ffffff); opacity: 1; }
    }
  }

  /* Messaging's drawer: the same padding and cards, flush with the window's edge. Hermes floats it
     and hangs its cards outside the text; here the cards keep to the text edge and pad their rows.
     Its scroller reserves a gutter on both sides, which the padding gives back. */
  .conn-sheet.msg-sheet {
    --portal-sheet-bleed: 0px;
    --hui-sheet-pad: calc(1.5rem - var(--portal-page-scrollbar-gutter, 0px));
    border-width: 0 0 0 1px;
    border-radius: 0;
  }
  .msg-sheet-head { padding: 1rem var(--hui-sheet-pad) 1.25rem; }
  .msg-sheet-titlerow { align-items: center; }
  .msg-sheet-close { margin-inline: auto -0.375rem; } /* the glyph, not its button, meets the edge */
  .msg-sheet-body { gap: 1.5rem; padding: 0 var(--hui-sheet-pad) 1.5rem; }
  .msg-sheet-card { padding-inline: 1rem; }
  .msg-sheet-body .portal-card[data-bleed='false'],
  .msg-sheet :is(.msg-sheet-error, .msg-notices [data-slot='alert']) { padding-inline: 1rem; }

  /* The Official/Verified tag on catalog rows is the soft neutral pill, the same one used in
     menus and on a tool's badges: 12px at 400 in \`#a7a7a7\` on a 6% white veil, no border, no
     glyph. Hermes paints a solid brand chip with semibold dark ink, which reads as a button. */
  .msg-info-badge {
    height: 1.25rem;
    padding: 0 0.5rem;
    border-radius: 999px;
    background: var(--hui-hover);
    color: var(--hui-pill-ink);
    font-size: var(--hui-text-tiny);
    font-weight: 400;
    letter-spacing: 0;
  }
  .msg-info-icon { display: none; }

  /* ── An app's full tool list ── */
  .conn-tools-group { gap: 0.5rem; }
  .conn-tools-group-header { padding-inline: 0; }
  .conn-tools-group-title { font-size: 0.9375rem; font-weight: 500; }
  .conn-tools-group-action { color: var(--hui-muted); font-weight: 400; &:hover { color: var(--hui-ink); } }
  .conn-tools-group-card { background: var(--hui-drawer-card); }
  .conn-tools-row-main { min-height: var(--hui-bar-height); padding: 0.5rem 1rem; }
  .conn-tool-name { font-weight: 400; }
  .conn-tool-details { padding: 0.625rem 1rem 0.75rem 3.25rem; background: none; } /* under the name */
  :is(.conn-badge, .conn-tool-badge) {
    padding-inline: 0.5rem;
    border: 0;
    background: var(--hui-hover);
    font-weight: 400;
    text-transform: none;
    > [aria-hidden] { display: none; }
    &:not(.conn-badge-destructive) { color: var(--hui-pill-ink); }
    &.conn-badge-off { background: none; }
  }
}

/* ───── New and Edit routine: Connections' drawer (512px, canvas, #202020 cards) holding a form ─────
   Its menus open inside the sheet, so the canvas is set on the sheet and its footer, not through
   --portal-surface-elevated, which the menus may read too. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] .routines-sheet {
  --portal-surface-select: var(--portal-surface-field); /* dropdowns and text fields are one set of boxes */
  --portal-settings-inset: 0.75rem;
  width: min(32rem, 100vw);
  border-color: var(--portal-stroke-hairline);
  background: var(--hui-canvas);

  /* Title and close share one line; the glyph, not its button, meets the 24px edge. */
  .routines-sheet-scroll { padding: 0.875rem 1.5rem 1.5rem; }
  .routines-sheet-header {
    margin-bottom: 1.25rem;
    padding: 0.125rem 2.5rem 0 0;
    [data-slot='sheet-title'] { line-height: 1.5rem; letter-spacing: -0.01em; }
  }
  > .sheet-close-button { right: 1.125rem; width: var(--hui-control-size); height: var(--hui-control-size); }

  /* Label over field over hint, all 13px, on one 6px gap. */
  .routines-form { gap: 1.25rem; }
  :is([data-slot='field-label'], .routines-field > legend) { font-size: var(--hui-text-small); }
  .routines-field > legend { margin-bottom: 0; }
  [data-slot='select-trigger'] { padding-inline: 0.75rem 0.5rem; font-weight: 400; }

  /* Choice tiles and lists are the drawer's cards: fill only. The picked tile is the selected grey. */
  :is(.routines-tile, .routines-templates-list, .routines-checks) {
    border-color: transparent;
    border-radius: var(--hui-radius-card);
    background: var(--hui-drawer-card);
  }
  .routines-tile {
    &:hover { background: var(--hui-tile-hover); }
    &[data-checked] { &, &:hover { border-color: transparent; background: var(--hui-control); } }
  }
  .routines-tile-title { font-weight: 400; line-height: 1.25rem; }
  .routines-tile-hint { color: var(--hui-muted); line-height: 1.25rem; }
  :is(.routines-templates-list, .routines-checks) { gap: 0; padding: 0.25rem; }
  :is(.routines-template, .routines-check) { border-radius: var(--hui-radius-control); }

  /* Advanced folds open on the page, so its hover is a rounded row whether open or closed. */
  .global-settings-disclosure > summary { padding-block: 0.5rem; border-radius: var(--hui-radius-control); }
  .global-settings-disclosure-title { font-weight: 500; }

  /* The footer is a dialog's: no rule over it, and Cancel is a grey button as tall as the rest. */
  .routines-sheet-footer {
    padding: 1rem 1.5rem calc(1rem + var(--portal-safe-bottom));
    border: 0;
    background: var(--hui-canvas);
    button[data-size][data-variant='ghost'] {
      background-color: var(--hui-control);
      color: var(--hui-ink);
      font-size: var(--hui-text);
      &:hover:not(:disabled) { background-color: var(--hui-control-hover); }
    }
  }
}

/* ───── An agent's page and its drawers ─────
   The drawers (Name & color, Conversation style, AI model, Ask before acting, an action's setup) are
   Connections' drawer: 512px, canvas, flush with the window's edge, #202020 cards. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  .agent-sheet.agent-sheet {
    --portal-settings-card: var(--hui-drawer-card);
    --portal-surface-card: var(--hui-drawer-card);
    inset-block: 0;
    inset-inline-end: 0;
    width: min(32rem, 100vw);
    max-width: 100vw;
    padding-inline: 0;
    padding-block-end: 0;
    border-width: 0 0 0 1px;
    border-color: var(--portal-stroke-hairline);
    border-radius: 0;
    background: var(--hui-canvas);
  }
  /* The × shares the title's line: its row takes no height, so Hermes' room for window controls
     above it still holds. The glyph, not its button, meets the 24px edge. */
  .agent-sheet-toprow {
    position: relative;
    z-index: 1;
    height: var(--hui-control-size);
    margin-block-end: -1.75rem;
    padding-inline-end: 1.125rem;
  }
  .agent-sheet-close {
    width: var(--hui-control-size);
    height: var(--hui-control-size);
    border-radius: var(--hui-radius-control);
    &:not(:hover) { background: transparent; }
  }
  .agent-sheet-header {
    gap: 0;
    margin-block: 0 1.25rem;
    padding: 0.125rem 3.5rem 0 1.5rem;
    &[data-has-extra] { margin-block-end: 1rem; }
  }
  .agent-sheet-title { font-size: 1.25rem; font-weight: 500; line-height: 1.5rem; letter-spacing: -0.01em; }
  .agent-sheet-description { color: var(--hui-muted); font-size: var(--hui-text); line-height: 1.25rem; }
  .agent-sheet-search { margin: 0 1.5rem 0.75rem; }
  /* The scrollbar's gutter comes out of the padding, so cards keep one width with or without it. */
  .agent-sheet-body {
    gap: 0.75rem;
    padding: 0 calc(1.5rem - var(--portal-page-scrollbar-gutter, 0px)) 1.5rem;
    scrollbar-gutter: stable both-edges;
    > * { flex-shrink: 0; }
  }
  .agent-sheet-banner { margin-inline: 0; }
  .agent-sheet-card { border-radius: var(--hui-radius-card); }
  .agent-sheet-search-empty { padding: 0.375rem 0.75rem; color: var(--hui-muted); font-size: var(--hui-text-small); line-height: 1.25rem; }

  /* Choices: a menu's rows (32px, rounded hover, no rules), the picked one marked by a check alone. */
  .agent-sheet-card:has(> :is(.agent-choice-option, .agent-sheet-search-empty)) { padding: 0.25rem; }
  .agent-choice-option.agent-choice-option {
    min-height: 2rem;
    padding: 0.375rem 0.75rem;
    border: 0;
    border-radius: var(--hui-radius-control);
    contain-intrinsic-block-size: auto 1.25rem;
    &:has(.agent-choice-description) { contain-intrinsic-block-size: auto 2.5rem; }
  }
  .agent-choice-text { gap: 0; }
  .agent-choice-title { font-size: var(--hui-text); font-weight: 400; line-height: 1.25rem; }
  .agent-choice-description { color: var(--hui-muted); font-size: var(--hui-text-small); line-height: 1.25rem; }
  /* AI model, the one list with a search box: one line each, the provider at its end. */
  .agent-sheet-search + .agent-sheet-body {
    .agent-choice-option.agent-choice-option { contain-intrinsic-block-size: auto 1.25rem; }
    .agent-choice-text { flex-direction: row; justify-content: space-between; gap: 1rem; }
    .agent-choice-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .agent-choice-description { flex: none; }
  }
  .agent-choice-option .agent-choice-radio.agent-choice-radio {
    border: 0;
    background: none;
    color: var(--hui-ink);
    .codicon { font-size: 1rem; }
  }

  /* Name & color: the agent swatches' 20px dots on 28px tiles; the picked one gets the grey tile. */
  .agent-name-color-card { gap: 0.75rem; padding: 0.75rem 1rem; }
  .agent-name-row { min-height: 0; }
  .agent-sheet-swatches {
    display: flex;
    gap: 0;
    margin-inline-start: -4px; /* the dots, not their tiles, meet the text edge */
    padding: 0;
  }
  .agent-sheet-swatch {
    display: grid;
    place-items: center;
    width: var(--hui-control-size);
    height: var(--hui-control-size);
    border-radius: var(--hui-radius-control);
    background: none;
    &::before { content: ''; width: 1.25rem; height: 1.25rem; border-radius: 50%; background: currentColor; }
    &:hover:not(:disabled) { background: var(--hui-hover); }
    &[data-selected] { &, &:hover { background: var(--hui-picked); } &:not(:focus-visible) { outline: none; } }
  }
  .agent-sheet .agent-avatar-setting {
    [data-slot='settings-row'] > div { padding-block: 0; }
    [data-slot='settings-row'] > div > div:first-child > div {
      font-size: var(--hui-text);
      font-weight: 400;
      line-height: 1.25rem;
      + div { margin-top: 0; color: var(--hui-muted); font-size: var(--hui-text-small); }
    }
    .agent-avatar-setting-actions { gap: 0.5rem; }
    .agent-avatar-picker-panel { margin-top: 0.75rem; padding: 0; }
    .portal-orb-mask-row { display: none; } /* the card above already has these colours */
  }
  /* An action's setup. Its own heading repeats the drawer's title and "needs setup" line. */
  .agent-sheet-header:has(+ .agent-sheet-body > header) { margin-block-end: 0; }
  .agent-sheet-body > header {
    > div:has(> h3) { display: none; }
    > p { margin-top: 0; color: var(--hui-muted); font-size: var(--hui-text); line-height: 1.25rem; }
  }
  /* Its providers: one card of the same 32px rows, what each needs as plain text at the row's end. */
  .agent-sheet-body > .grid:has(> .rounded-xl) {
    gap: 0;
    > div:not(.rounded-xl) { margin-block-end: 0.75rem; padding: 0; }
    > .rounded-xl {
      padding: 0 0.25rem;
      border-radius: 0;
      background: var(--hui-drawer-card);
      &:not(.rounded-xl + .rounded-xl) { padding-block-start: 0.25rem; border-start-start-radius: 12px; border-start-end-radius: 12px; }
      &:last-child { padding-block-end: 0.25rem; border-end-start-radius: 12px; border-end-end-radius: 12px; }
      > button[aria-expanded] {
        min-height: 2rem;
        padding: 0.375rem 0.75rem;
        border-radius: var(--hui-radius-control);
        background: transparent;
        &:hover { background: var(--portal-surface-row-hover); }
        > span { flex: 1; gap: 0.75rem; }
        .truncate { margin-inline-end: auto; font-size: var(--hui-text); font-weight: 400; line-height: 1.25rem; }
        [data-slot='badge'] {
          height: auto;
          padding: 0;
          background: none;
          font-size: var(--hui-text-small);
          font-weight: 400;
          &[data-variant='default'] { color: var(--hui-ink); }
          &[data-variant='muted'] { color: var(--hui-muted); }
        }
      }
      > button + div {
        padding: 0.125rem 0.75rem 0.75rem;
        background: transparent;
        > p { color: var(--hui-muted); font-size: var(--hui-text-small); line-height: 1.25rem; }
        /* Use for Search, Use for Extract: grey buttons, not bare words. */
        button[data-variant='text'][data-size='xs'] {
          height: var(--hui-control-size);
          padding-inline: 0.75rem;
          border-radius: var(--hui-radius-control);
          background: var(--hui-control);
          color: var(--hui-ink);
          font-size: var(--hui-text-small);
          font-weight: 400;
          text-decoration: none;
          &:hover:not(:disabled) { background: var(--hui-control-hover); }
        }
      }
    }
  }
  /* More settings, and the like: a quiet line on the cards' text edge. */
  .agent-sheet-more { color: var(--hui-muted); font-size: var(--hui-text-small); font-weight: 400; line-height: 1.25rem; &:hover { color: var(--hui-ink); text-decoration: none; } }
  .agent-sheet .agent-sheet-more { margin-inline-start: 1rem; }

  /* The page itself: 40px rows, 56px with a second line, right under their label. */
  .agent-overview-stack { gap: 2rem; }
  .agent-overview-section.agent-overview-section { gap: 0.25rem; }
  .agent-overview-section .portal-section-head > h2 { font-size: 0.9375rem; line-height: 1.25rem; }
  :is(.agent-overview-row, .agent-collection-row) { min-height: 2.5rem; padding-block: 0.5rem; }
  .agent-overview-row[data-two-line] { min-height: 0; }
  :is(.agent-overview-row-text, .agent-collection-row-text) { gap: 0; }
  :is(.agent-overview-row-title, .agent-collection-row-title) { line-height: 1.25rem; }
  :is(.agent-overview-row-description, .agent-overview-row-reason, .agent-collection-row-description, .agent-collection-row-reason) {
    color: var(--hui-muted);
    font-size: var(--hui-text-small);
    line-height: 1.25rem;
  }
  .agent-overview-row-value { color: var(--hui-muted); font-size: var(--hui-text-small); font-weight: 400; }
  .agent-overview-row > .codicon { width: var(--hui-icon-size); height: var(--hui-icon-size); }

  /* Instructions: one large field under the page's title, with the count and Save on the canvas below
     it. The section's own heading says again what the title and the count already do. */
  .agent-settings-instructions-section > .portal-section-head { display: none; }
  .agent-settings-instructions.agent-settings-instructions {
    display: flex;
    flex-direction: column;
    height: auto;
    max-height: max(16rem, calc(100dvh - 11rem)); /* a long prompt scrolls inside; Save stays in view */
    margin-inline: 0;
    border-radius: 0;
    overflow: visible;
    > :first-child {
      flex: 0 1 auto;
      height: auto;
      border: 1px solid transparent;
      border-radius: var(--hui-radius-card);
      background: var(--hui-raised);
      &:focus-within { border-color: var(--portal-stroke-strong); }
      > div { display: flex; flex-direction: column; padding: 0; }
    }
    .cm-editor { flex: 0 1 auto; height: auto; min-height: 0; color: var(--hui-ink); outline: none; }
    .cm-scroller { padding-block: 0; }
    /* The room is the text's own, so a click anywhere in the field lands in it. */
    .cm-content { min-height: 20rem; padding: 0.75rem 1rem; caret-color: var(--hui-ink); }
    .cm-cursor { border-left-color: var(--hui-ink); }
    /* Prose, so Markdown keeps its bold and italics but not GitHub's code colours. */
    .cm-line span { color: inherit; }
  }
  .agent-settings-instructions .agent-settings-instructions-footer.agent-settings-instructions-footer {
    flex: none;
    min-height: 0;
    padding: 0.75rem 0 0;
    border-top: 0;
    > button { height: var(--hui-control-size); }
    /* Nothing to save yet: a quiet grey button, not a washed-out white one. */
    > button:disabled { background: var(--hui-control); color: var(--hui-muted); opacity: 1; }
  }
  .agent-settings-instructions-meta { color: var(--hui-muted); font-size: var(--hui-text-small); font-weight: 400; line-height: 1.25rem; }
}

/* ───── Hermes Market (and the Tools tab, which shares its cards) ───── */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  /* "Updates" and "Install from Git" are smaller Button sizes than Filters and Sort beside them. */
  .portal-page-sticky-controls button:is([data-variant='secondary'], [data-variant='outline']):is([data-size='sm'], [data-size='xs']) {
    gap: 0.375rem;
    font-size: var(--portal-type-ui-size);
    font-weight: var(--portal-weight-medium);
  }

  /* Hermes hangs every card outside the column by --portal-settings-inset so that card text meets
     the page's text edge. Here the card's own edge meets it; cards set the inset back as padding. */
  :is(.catalog-discovery, .catalog-filtered-results) {
    --portal-settings-inset: 0px;
    --capabilities-gap-section: 2rem;
    --capabilities-gap-heading: 0.75rem;
  }
  [data-catalog-card] { --portal-settings-inset: 1rem; }
  .catalog-discovery > section:first-child > .catalog-section-heading { padding-top: 0; }
  /* All, Installed, Updates: a pick-one strip like the rest, so no outline round it. */
  .catalog-quick-filters.catalog-quick-filters [data-slot='segmented-control'] { height: var(--hui-control-size); padding: 0; border: 0; }
  .catalog-section-heading {
    h2 { line-height: 1.25rem; }
    p { margin-top: 0; color: var(--hui-muted); font-size: var(--hui-text-small); line-height: 1.25rem; }
  }

  /* One even grid. Hermes' mosaic stretches its double-size cards over two rows, which leaves
     them half empty once the text is compact. */
  :is(.catalog-bento, .catalog-feature-row, .catalog-filtered-results > .catalog-grid) {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
    grid-auto-rows: auto;
    gap: 1rem;
    > [data-catalog-card] { grid-area: auto; }
  }
  .catalog-banner-list { gap: 0.75rem 1rem; }

  /* Card text: maker, title, two lines, then the tag line on the card's floor. */
  [data-catalog-card] {
    .catalog-card-title { font-size: 0.9375rem; font-weight: 500; line-height: 1.25rem; }
    .catalog-card-description { color: var(--hui-muted); font-size: var(--hui-text-small); line-height: 1.125rem; }
    .catalog-card-topline { color: var(--hui-muted); font-size: var(--hui-text-tiny); line-height: 1rem; }
    .catalog-card-footer > span:last-child > span:not(.catalog-hero-action) { font-size: var(--hui-text-tiny); }
    /* The tier is the soft neutral pill used in menus; the version is plain text beside it. */
    .catalog-card-footer [data-slot='badge']:is([data-variant='default'], [data-variant='success'], [data-variant='muted']) {
      height: 1.25rem;
      padding: 0 0.5rem;
      border: 0;
      border-radius: 999px;
      background: var(--hui-hover);
      color: var(--hui-pill-ink);
      font-size: var(--hui-text-tiny);
      font-weight: 400;
      letter-spacing: 0;
      &[data-variant='muted']:not(:first-child) { padding-inline: 0.25rem; background: none; color: var(--hui-muted); }
    }
  }
  [data-catalog-card]:is([data-catalog-variant='showcase'], [data-catalog-variant='compact']) {
    .catalog-card-topline { min-height: 1.5rem; margin: 0; padding-block: 0.625rem 0; }
    .catalog-card-topline > span:last-child { margin-inline-end: -0.375rem; } /* the glyph, not its button, meets the edge */
    .catalog-card-copy { gap: 0.25rem; margin-top: 0; padding-block: 0 0.75rem; }
    .catalog-card-description { min-height: 0; -webkit-line-clamp: 2; }
    .catalog-card-footer { margin-top: auto; padding-block: 0 0.75rem; }
    /* No maker (most skills): the + shares the title's line instead of holding an empty one. */
    &:has(> .catalog-card-topline > span:first-child:empty) {
      .catalog-card-topline { position: absolute; inset: 0 0 auto auto; }
      .catalog-card-copy { padding-block-start: 0.75rem; }
      .catalog-card-copy > div:first-child { padding-inline-end: 1.5rem; }
    }
  }
  [data-catalog-card][data-catalog-variant='horizontal'] {
    min-height: 0;
    .catalog-card-copy { gap: 0; padding-block: 0.75rem; }
  }

  /* The featured card is the one display step. */
  [data-catalog-card][data-catalog-variant='hero'] {
    --portal-settings-inset: 1.25rem;
    gap: 0.5rem;
    padding-block: 1.25rem;
    .catalog-card-copy { gap: 0.375rem; }
    .catalog-card-copy button > span { font-size: 1.25rem; font-weight: 500; letter-spacing: -0.01em; line-height: 1.5rem; }
    .catalog-card-description { line-height: 1.25rem; }
    .catalog-card-footer { margin-top: auto; padding-top: 0.25rem; }
  }

  /* The closing "build your own" banner, at the featured card's scale. */
  .catalog-developer {
    aspect-ratio: auto;
    min-height: 0;
    padding: 1.25rem;
    h3 { font-size: 1.25rem; font-weight: 500; letter-spacing: -0.01em; line-height: 1.5rem; }
  }
  .catalog-developer-content { min-height: 0; gap: 0.5rem; }
  .catalog-developer-ctas { gap: 0.5rem; padding-top: 0.5rem; }
}

/* ───── Settings pages ───── */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  /* No dark rim inside the theme colours, background cards and connection-mode cards. */
  --portal-choice-rim: transparent;

  /* Theme colours: the agent swatches' 20px dots on 28px tiles; the picked one gets the grey tile. */
  .discovery-theme-colors {
    gap: 0;
    margin-inline-start: -4px; /* the dots, not their tiles, meet the edge */
    .discovery-theme-color {
      place-items: center;
      place-content: center;
      width: var(--hui-control-size);
      height: var(--hui-control-size);
      border-radius: var(--hui-radius-control);
      &:hover { background: var(--hui-hover); }
      &:has(:checked) { background: var(--hui-picked); }
      .discovery-theme-swatch { inline-size: 1.25rem; block-size: 1.25rem; box-shadow: none; }
    }
  }

  [data-page-surface] [data-slot='overlay-main'] {
    /* Pick-one strips take the tab track here: one step off the canvas, the pick a strong step up. */
    :is([data-slot='segmented-control'], .discovery-theme-modes, .portal-page-tabs[data-variant='segmented'] .portal-page-tabs-list) {
      background-color: var(--hui-track);
      > :is([aria-pressed='true'], [aria-selected='true'], :has(:checked)) {
        &, &:hover { background-color: var(--hui-track-picked); }
      }
    }
    /* In light the pick is white and the page is white, so the control's rounded end dissolved
       into the page and only the track read as the control. A hairline traces the pick. */
    &:not(.dark) :is([data-slot='segmented-control'], .discovery-theme-modes, .portal-page-tabs[data-variant='segmented'] .portal-page-tabs-list) {
      > :is([aria-pressed='true'], [aria-selected='true'], :has(:checked)) {
        box-shadow: inset 0 0 0 1px rgb(var(--hui-veil) / 0.08);
      }
    }

    /* Usage: the card already insets its rows, so the toolbar's own inset pushed it in twice. */
    .usage-settings-toolbar { padding: 0; }
    .usage-settings-toolbar + .usage-settings-panel { border-top: 0; }

    /* A page's intro and search box sit on the page's own section gap, with no padding on top of it. */
    .global-settings-overview > div:has(> div > [data-slot='page-description']) { padding-bottom: 0; }
    .global-settings-overview > div > div > [data-slot='page-description'] { margin: 0; }
    .global-settings-overview > [data-slot='settings-page-search'] { padding-bottom: 0; }

    /* Rows bring 16px of their own, so their heading needs little more. */
    .global-settings-section:has(> .global-settings-card) { gap: 0.25rem; }
    /* The chevron, not its box, meets the text edge. */
    .global-settings-disclosure-caret { margin-inline-end: -3px; }

    /* Keyboard shortcuts: the open row, All shortcuts and Advanced are one ruled list, closed by the
       footer's rule. Hermes spaces them as three separate sections. */
    .global-settings-section > .global-settings-card + .global-settings-disclosure { margin-top: -0.25rem; }
    .global-settings-section:has(> .global-settings-disclosure) + .global-settings-disclosure,
    .global-settings-section:has(> .global-settings-disclosure) + .global-settings-disclosure + .global-settings-footer {
      margin-top: calc(-1 * var(--settings-section-gap));
    }
    .global-settings-section > .global-settings-card + .global-settings-disclosure,
    .global-settings-section:has(> .global-settings-disclosure) + .global-settings-disclosure {
      position: relative;
      &::before {
        content: '';
        position: absolute;
        inset: 0 var(--portal-settings-inset) auto;
        height: 1px;
        background: var(--portal-stroke-divider);
        pointer-events: none;
      }
      .global-settings-disclosure-title { font-weight: 400; }
    }
    /* Its × waits in the margin, so the keycaps end on the text edge. The caps are the button, so
       the row itself has no hover fill. */
    .global-shortcut-primary > .group {
      position: relative;
      &:hover { background: none; }
      > :last-child { position: absolute; inset: calc(50% - 0.75rem) -1.5rem auto auto; width: 1.5rem; height: 1.5rem; }
    }

    /* Machines: the cards stay on the text edge instead of hanging 24px outside it. */
    .gateway-mode-cards { --portal-settings-inset: 0px; gap: 1rem; }
    /* "Execution on this computer" renames its select's data-slot, so no dropdown style reaches it. */
    [data-slot='user-device-mode'] {
      height: var(--hui-control-size);
      min-height: var(--hui-control-size);
      padding: 0 0.5rem 0 0.75rem;
      border: 1px solid transparent;
      border-radius: var(--hui-radius-control);
      background: var(--portal-surface-select);
      box-shadow: none;
      font-size: var(--portal-type-ui-size);
      &:hover { border-color: transparent; background: var(--portal-surface-control-hover); }
      &:is(:focus-visible, [data-state='open']) { border-color: var(--portal-stroke-strong); }
    }
  }
}

/* ───── Providers & Keys: Connections' rows ─────
   Two 20px lines, 12px above and below, ruled on the text edge, with a rounded hover fill. Hermes
   tints whole rows edge to edge and pulls the first one up into card padding this skin removes. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] [data-page-surface] {
  .portal-provider-list > .portal-provider-row {
    margin-block: 0;
    padding-block: 0;

    /* Rows that are one button: Nous Portal, Run models locally, and every unconnected provider. */
    &:not(.portal-provider-row-action) > button {
      position: relative;
      isolation: isolate;
      width: 100%;
      margin-inline: 0;
      padding: 0.75rem 0;
      background: none;
      &::before {
        content: '';
        position: absolute;
        z-index: -1;
        inset: 0.25rem -0.75rem;
        border-radius: var(--hui-radius-control);
      }
      &:hover::before { background: var(--portal-surface-row-hover); }
      > svg { margin-inline-end: -4px; color: var(--hui-muted); } /* the glyph, not its box, meets the edge */
    }
    /* Connected providers: a button beside its icon actions. */
    > .portal-row-bleed-hover {
      &::before { inset-block: 0.25rem; }
      [data-slot='row-button'] { padding: 0.75rem 0; }
      [data-slot='row-button'] + div { margin-inline-end: -4px; padding-inline-end: 0; }
      [data-size='icon-xs'] { color: var(--hui-muted); > svg { width: var(--hui-icon-size); height: var(--hui-icon-size); } }
    }

    /* Only Nous Portal has a logo, which pushed its name off the edge every other name starts on. */
    img { display: none; }
    .font-semibold:not(.bg-primary) { display: block; font-size: var(--hui-text); font-weight: 400; line-height: 1.25rem; }
    p { margin-top: 0; color: var(--hui-muted); font-size: var(--hui-text-small); font-weight: 400; line-height: 1.25rem; }

    /* Tags: the soft neutral pill, and Machines' green one for Connected. */
    span:is(.bg-primary, [class~='bg-primary/10']) {
      height: 1.25rem;
      padding: 0 0.5rem;
      border-radius: 999px;
      background: var(--hui-hover);
      color: var(--hui-pill-ink);
      font-size: var(--hui-text-tiny);
      font-weight: 400;
      letter-spacing: 0;
      line-height: 1;
      > :is(svg, .dither) { display: none; }
      &:has(> svg) { background: var(--portal-badge-ok-fill); color: var(--portal-badge-ok-ink); }
    }
  }

  /* "Connected" and "Other providers" head their rows, so no rule boxes them in. */
  .portal-provider-list > .portal-provider-row-label {
    padding: 1.25rem 0 0.25rem;
    color: var(--hui-muted);
    font-size: var(--hui-text-small);
    font-weight: 400;
  }
  .portal-provider-list > .portal-provider-row + .portal-provider-row-label,
  .portal-provider-list > .portal-provider-row-label + .portal-provider-row { border-top: 0; }
  .portal-provider-list > .portal-provider-row-action {
    padding: 0.75rem 0;
    button { padding-block: 0; color: var(--hui-ink); font-size: var(--hui-text); font-weight: 400; line-height: 1.25rem; }
  }

  /* API keys: the dot sits centered in the Add row's 16px icon column, so both labels line up. */
  .portal-credential-row {
    padding-block: 0.5rem;
    &::before { inset: 0.125rem -0.75rem; border-radius: var(--hui-radius-control); }
    &[data-expanded]::before { background: rgb(var(--hui-veil) / 0.04); }
    .h-8 { height: var(--hui-control-size); }
    .size-2.rounded-full { margin-inline: 4px; &.bg-primary { background: var(--portal-status-online); } }
    [data-size='icon-xs'] > svg { width: var(--hui-icon-size); height: var(--hui-icon-size); }
  }
  .provider-keys-card > .global-settings-add-row {
    gap: 0.5rem;
    > .codicon { flex: none; width: var(--hui-icon-size); height: var(--hui-icon-size); }
  }
  .global-settings-disclosure-description { font-size: var(--portal-type-meta-size); }
  .agent-settings-body .global-settings-disclosure-caret { margin-inline-end: -3px; }
}

/* ───── Library: Hermes' layout, with Connections' section headings ───── */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  .library-stage > .library-section + .library-section { margin-top: 2rem; }
  .library-section {
    .portal-section-head { align-items: center; }
    .portal-section-head > h2 { font-size: 0.9375rem; line-height: 1.25rem; }
    &:has(.library-table) { gap: 0.25rem; }
  }
  .library-section-count { margin-inline-start: 0.25rem; color: var(--hui-muted); font-size: var(--hui-text-small); }
  /* "View all →" is plain ink on the text edge, as Connections' "See all". The arrow is drawn in
     the icon rules at the end of this file. \`!important\` beats the page-wide 28px button rule. */
  .library-section .portal-section-trailing > button[data-size][data-variant][data-variant][data-variant='secondary'] {
    height: auto;
    min-height: 0 !important;
    gap: 0.375rem;
    padding: 0 !important;
    border-radius: 4px;
    color: var(--hui-ink);
    font-size: var(--hui-text);
    font-weight: 400;
    line-height: 1.25rem;
    &, &:hover, &:active { background: none; }
    &:hover { color: var(--hui-ink-strong); }
    > svg { width: var(--hui-icon-size); height: var(--hui-icon-size); }
  }

  /* Image cards are Hermes Market's: same grid and corners, a 2:1 picture flush with the card's
     top and sides, then the title and a quiet line on the card's 1rem inset. */
  .library-grid { grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr)); }
  .library-card {
    gap: 0;
    padding: 0;
    overflow: hidden;
    border-radius: var(--portal-radius-settings-card);
  }
  .library-card-thumb {
    position: relative;
    height: auto;
    aspect-ratio: 2 / 1;
    border-radius: 0;
    > img { position: absolute; inset: 0; } /* out of flow, so a tall picture is cropped, not stretching the box */
  }
  .library-card-meta { gap: 0.25rem; padding: 0.75rem 1rem; }
  .library-card-name { font-size: 0.9375rem; font-weight: 500; line-height: 1.25rem; }
  .library-card-sub { color: var(--hui-muted); font-size: var(--hui-text-small); line-height: 1.125rem; }
  .library-skeleton-card { height: auto; aspect-ratio: 3 / 2; border-radius: var(--portal-radius-settings-card); }

  /* Hermes' own table and columns, in the theme's type, greys and row height. */
  .library-table {
    th { padding-block: 0.5rem; color: var(--hui-muted); font-size: var(--hui-text-small); letter-spacing: 0; line-height: 1.25rem; text-transform: none; }
    td { padding-block: 0.75rem; }
    .library-row-open { line-height: 1.25rem; }
    /* The soft neutral pill used in menus and on catalog rows. */
    .library-tag {
      padding: 0 0.5rem;
      border-radius: 999px;
      background: var(--hui-hover);
      color: var(--hui-pill-ink);
      font-size: 0.6875rem;
      letter-spacing: 0.02em;
      line-height: 1.25rem;
      text-transform: uppercase !important; /* file types stay in capitals, as in Hermes; beats the sentence-case rule */
    }
    td.library-col-location { color: var(--hui-muted); .library-url { color: inherit; } }
    .library-chat-cell { gap: 0; line-height: 1.25rem; }
    .library-chat-date { color: var(--hui-muted); font-size: var(--hui-text-small); }
  }
}

/* Connections' Filters, and the tools list's: the menus' surface and 28px rows, not Hermes' 420px
   card with a display-size title and 40px controls. Its controls are filled at rest, so they get a
   12px margin, not the 4px inset of rows that fill only on hover. Labels and fills share that edge. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] .conn-filter-popover {
  width: min(21rem, calc(100vw - 2rem));
  padding: 0.5rem 0.75rem 0.75rem;
  border-color: var(--portal-stroke-floating-menu);
  background: var(--portal-surface-floating);

  .conn-filter-form { gap: 0.75rem; }
  .conn-filter-head { min-height: var(--hui-control-size); margin-block-end: -0.25rem; }
  .conn-filter-title {
    font-family: var(--portal-font-body);
    font-size: var(--hui-text);
    font-weight: 500;
    letter-spacing: 0;
    line-height: 1.25rem;
  }
  .conn-filter-clear {
    min-height: var(--hui-control-size);
    padding: 0;
    color: var(--hui-muted);
    font-size: var(--hui-text-small);
    font-weight: 400;
    &:hover { color: var(--hui-ink); text-decoration: none; }
  }

  .conn-filter-section { gap: 0; }
  .conn-filter-label {
    padding: 0 0 0.375rem;
    color: var(--hui-muted);
    font-size: var(--hui-text-small);
    font-weight: 400;
  }
  .conn-filter-hint { display: none; } /* "Choose one": the strip and the checkboxes already say so */

  .conn-filter-area-toggle {
    min-height: var(--hui-control-size);
    gap: 0.5rem;
    padding: 0 0.5rem 0 0.75rem;
    border: 0;
    background: var(--hui-control);
    &:hover { background: var(--portal-surface-floating-hover); }
  }
  /* The opened list continues the menu instead of sitting in a box of its own. */
  .conn-filter-area { gap: 0; margin-top: 4px; padding: 0; border: 0; background: none; }
  .conn-filter-area-search { height: var(--hui-control-size); padding-inline: 0.75rem; border: 0; }
  .conn-filter-area-list { gap: 0; padding: 0; }
  .conn-filter-area-option { padding-inline: 0.75rem 0.5rem; border: 0; color: var(--hui-ink); font-size: var(--hui-text); }
  .conn-filter-area-empty { padding: 0.25rem 0.75rem; }

  .conn-filter-grid { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .conn-filter-option { min-height: var(--hui-control-size); padding: 0.25rem 0.75rem; border: 0; color: var(--hui-ink); font-size: var(--hui-text); }
  /* The check marks what's picked; the fill is only for the pointer. */
  :is(.conn-filter-area-option, .conn-filter-option) {
    &, &:is([aria-selected='true'], [aria-checked='true']) { background: none; }
    &:hover { background: var(--portal-surface-floating-hover); }
  }

  .conn-filter-apply {
    height: var(--hui-control-size);
    min-height: var(--hui-control-size);
    font-size: var(--hui-text);
    font-weight: 500;
  }
}

/* Keycaps: 20px tall, so the 8px control radius turns them into pills. 4px also nests in the
   28px search box's 8px corner. A search box's "/" hint is the exception: shortcut
   hints stay plain grey text (see the menu rows), so drop the keycap's fill, rim and shadow. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  :is([data-page-surface], .hermes-floating-surface, [data-slot='dialog-content']) [data-slot='kbd'] { border-radius: 4px; }
  :is(.conn-keycap, .conn-tools-search [data-slot='kbd']) {
    min-width: 0;
    width: auto;
    height: auto;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: none;
    box-shadow: none;
    /* The field's 8px padding alone left the slash hugging the rim; 6px more lands it where the
       old 20px keycap's centered glyph sat. */
    margin-inline-end: 0.375rem;
    color: var(--hui-ink-faint);
    font-family: inherit;
    font-size: var(--hui-text-small);
    font-weight: 400;
    line-height: 1;
  }
}

/* Tooltips: a small dark chip with a hairline rim and no arrow, not the inverted
   bubble. The hidden-agent help card keeps its own look. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  .tooltip-bubble:not(.portal-hidden-help) {
    padding: 3px 7px;
    border: 1px solid var(--hui-tooltip-rim);
    border-radius: 6px;
    background: var(--hui-tooltip);
    color: var(--hui-tooltip-ink);
    font-size: var(--hui-text-tiny);
    font-weight: 400;
    line-height: 15px;
  }
  .tooltip-bubble:not(.portal-hidden-help) [data-slot='tooltip-arrow'] {
    display: none !important; /* Radix sets display: block inline */
  }

  /* Thin, quiet scrollbars. */
  ::-webkit-scrollbar { width: 10px; height: 10px; }
  ::-webkit-scrollbar-thumb {
    background: rgb(var(--hui-veil) / 0.12);
    border: 3px solid transparent;
    border-radius: 999px;
    background-clip: padding-box;
  }
  ::-webkit-scrollbar-track { background: transparent; }

  /* Model list: the bar sits in the menu's own 4px inset, so rows end as far from the right
     edge as from the left. The stable gutter keeps that true when the list doesn't scroll. */
  [data-slot='model-catalog-menu'] {
    margin-inline-end: -4px;
    scrollbar-gutter: stable;
    &::-webkit-scrollbar { width: 4px; }
    &::-webkit-scrollbar-thumb { border-width: 0 1px 0 0; }
  }
}

/* ───── Cursor: no pointing hand anywhere ─────
   Hermes paints the hand on nearly every row, chip, tab and link (\`cursor-pointer\` utilities,
   plain \`cursor: pointer\` in its CSS, inline \`grab\` on pane tabs). Keep the plain arrow:
   reset every cursor to the browser's own pick: the arrow over controls, the I-beam over text.
   \`auto\` still hands a link the pointing hand, so links get the arrow outright, and fields keep
   their I-beam. The drag seams are the one exception: a col/row-resize arrow says what the drag
   does and isn't a hand, including the cursor a pane drag writes on the body inline. */
:root:where([data-hermes-theme^='hermui-flint']),
:root:where([data-hermes-theme^='hermui-flint']) * {
  cursor: auto !important;
}
:root:where([data-hermes-theme^='hermui-flint']) :is(a[href], area[href], [role='link']) {
  cursor: default !important;
}
:root:where([data-hermes-theme^='hermui-flint'])
  :is(input:not([type='button'], [type='submit'], [type='reset'], [type='checkbox'], [type='radio'], [type='range'], [type='file'], [type='color']), textarea, .xterm, [contenteditable]:not([contenteditable='false'])) {
  cursor: text !important;
}
:root:where([data-hermes-theme^='hermui-flint']) :is(.cursor-col-resize, .portal-nav-resize-handle) {
  cursor: col-resize !important;
}
:root:where([data-hermes-theme^='hermui-flint']) .cursor-row-resize { cursor: row-resize !important; }
:root:where([data-hermes-theme^='hermui-flint']) .cursor-e-resize { cursor: e-resize !important; }
:root:where([data-hermes-theme^='hermui-flint']) .cursor-w-resize { cursor: w-resize !important; }
:root:where([data-hermes-theme^='hermui-flint']) :is([data-hud-resize='n'], [data-hud-resize='s']) { cursor: ns-resize !important; }
:root:where([data-hermes-theme^='hermui-flint']) :is([data-hud-resize='e'], [data-hud-resize='w']) { cursor: ew-resize !important; }
:root:where([data-hermes-theme^='hermui-flint']) :is([data-hud-resize='ne'], [data-hud-resize='sw']) { cursor: nesw-resize !important; }
:root:where([data-hermes-theme^='hermui-flint']) :is([data-hud-resize='nw'], [data-hud-resize='se']) { cursor: nwse-resize !important; }
:root:where([data-hermes-theme^='hermui-flint']) body[style*='row-resize'] { cursor: row-resize !important; }
:root:where([data-hermes-theme^='hermui-flint']) body[style*='col-resize'] { cursor: col-resize !important; }

/* Classic shell fallbacks (if you ever flip back). */
:where([data-hermes-theme^='hermui-flint']) [data-slot="composer-root"] { border-radius: 24px; }
:where([data-hermes-theme^='hermui-flint']) .composer-human-message { border-radius: 20px; }

/* HermUI Flint's own rules, after ui/base/src/styles.css. Add one only when a token in theme.yaml can't
   express the change. Scope it to [data-hermes-theme^='hermui-flint'] like the base; the build rewrites that to
   hermui-flint. Three things make the look: round filled buttons, a hairline rim (rim, rim-width) around
   everything that is a surface, and Settings grouped into cards rather than ruled rows. */

/* One solid nav: Window Glass (on by default on macOS) leaves the left nav see-through, which the system
   tints grey. Paint <body>, its only painter under glass, with the rail. */
:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'][data-hermes-glass] body {
  background: var(--hui-rail);
}

:root:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] {
  /* White is unreadable on the swatch-yellow: its fills take dark ink instead. */
  &[data-portal-accent='yellow'] { --portal-raw-accent-on: #141414; }

  /* ── Round buttons: every toolbar glyph sits on a filled circle with a rim, and buttons with a
     label (the agent chip, Share-like actions) are pills of the same height. ── */
  :is(
    [data-tree-group] > [data-panel-header] :is(.portal-chrome-button, .portal-panel-add-tool, .portal-panel-more-tool),
    .portal-chrome-button:not([role='tab'] *, .portal-session-tab *),
    .portal-simple-panel-toggle,
    :is([data-slot='review-pane'], [data-slot='files-pane']) [data-slot='pane-section-header'] button:not([role='tab'], .absolute, .w-4),
    [data-slot='preview-browser-bar'] button:not([role='tab'], .absolute, .w-4),
    .group\\/rail button:not([role='tab'], .absolute, .w-4)
  ) {
    inline-size: 2.25rem;
    block-size: 2.25rem;
    border: var(--hui-rim-width) solid var(--hui-rim);
    margin-inline: 0.125rem; /* on the bar's 4px gap: 8px apart, as in the chats panel */
    border-radius: 999px;
    background-color: var(--hui-control) !important;
    &:hover { background-color: var(--hui-control-hover) !important; }
    &:is([aria-pressed='true'], [data-active='true'], [data-state='open']) { background-color: var(--hui-control-pressed) !important; }
  }
  /* The chat's header floats over the transcript, fading from the canvas to clear, and its title is
     a pill in the middle like the buttons around it. */
  [data-tree-group]:has(> * [data-composer-owner]) > [data-panel-header] {
    z-index: 3;
    margin-bottom: calc(-1 * var(--hui-bar-height));
    background: linear-gradient(var(--hui-canvas) 40%, transparent);
    /* A lone tab centers on the whole bar: the strip stops being its reference box, so the pill
       positions against the header, which spans the chat. */
    [data-zone-tabstrip]:has([role='tab']:only-child) { position: static; }
    [data-zone-tabstrip] [role='tab']:only-child {
      position: absolute;
      inset-block-start: 50%;
      inset-inline-start: 50%;
      translate: -50% -50%;
      max-inline-size: min(24rem, 40%);
      /* Its x is a circle of its own just past the pill, so the title keeps even sides. */
      > .pane-tab-content { padding-inline-end: 0; }
      [data-slot='pane-tab-close'] {
        inset-inline: 100% auto;
        inline-size: auto;
        padding-inline-start: 0.5rem; /* part of the tab, so the pointer keeps it open on the way over */
        align-items: center;
        > button {
          inline-size: 2.25rem;
          block-size: 2.25rem;
          border: var(--hui-rim-width) solid var(--hui-rim);
          border-radius: 999px;
          background: var(--hui-control);
          color: var(--hui-ink);
          &:hover { background: var(--hui-control-hover); }
        }
      }
    }
  }
  /* Every header's tabs are pills, in the chat and the side panel alike: a lone tab (Overview, a
     chat's title) is a filled, rimmed one, and among several only the open one is filled, the rest
     bare labels that fill on hover. */
  [data-tree-group] > [data-panel-header] [data-zone-tabstrip] [role='tab'] {
    block-size: 2.25rem;
    padding-inline: 0.5rem;
    border: var(--hui-rim-width) solid transparent;
    border-radius: 999px;
    &:hover { background: var(--hui-hover); }
    &:is(:only-child, [data-active='true']) {
      border-color: var(--hui-rim);
      &, &:hover { background: var(--hui-control); box-shadow: none; }
    }
  }
  /* The side panel's lone pill stands as far in from the panel's edge as its round buttons do. */
  [data-zone-pane='portal-overview'] > [data-panel-header] [data-zone-tabstrip] [role='tab']:only-child { margin-inline-start: 0; }

  /* No rule under the headers, in the chat or the side panel: the bar runs straight into what it heads. */
  [data-tree-group] > [data-panel-header]::after { display: none; }
  [data-tree-group] > [data-panel-header] .portal-panel-add-tool + .portal-panel-more-tool { margin-inline-start: 0.125rem; }
  &:has(.portal-simple-panel-toggle-wrap) .chat-agent-chip {
    block-size: 2.25rem;
    padding-inline: 0.375rem 0.875rem;
    border: var(--hui-rim-width) solid var(--hui-rim);
    border-radius: 999px;
    background-color: var(--hui-control);
    &:hover { background-color: var(--hui-control-hover); }
  }

  /* The chats panel's header buttons are the same circles, on the panel's own edge. */
  .portal-sidebar-head :is(button, [role='button']) {
    width: 2.25rem !important;
    height: 2.25rem !important;
    min-width: 2.25rem;
    margin-block: -0.3125rem;
    border: var(--hui-rim-width) solid var(--hui-rim);
    border-radius: 999px;
    background: var(--hui-control);
    &:hover { background: var(--hui-control-hover); }
    &[data-state='open'] { background: var(--hui-control-pressed); }
  }
  .portal-sidebar-head [data-slot='portal-sidebar-head-actions'] { gap: 0.5rem !important; }

  /* The chats panel has no title: its header is only circles, New chat (a +) last among them, as
     Grok's search and + are. New chat leaves its row for the header's end; with more than one agent
     its picker comes too, as a circle holding the agent it will start with. */
  .portal-sidebar-content { position: relative; }
  .portal-sidebar-wordmark { visibility: hidden; }
  .portal-sidebar .portal-new-session {
    position: absolute;
    z-index: 2;
    top: 0.75rem;
    inset-inline-end: var(--portal-sidebar-head-end);
    min-height: 0;
    margin: 0;
    gap: 0.5rem;
    flex-direction: row-reverse;
    overflow: visible;
    container-type: normal; /* Hermes' inline-size containment gives an absolute box no width */
    -webkit-app-region: no-drag; /* it sits on the header, a window-drag area that would eat its clicks */
    background: none;
    > :is(button, .portal-new-session-picker) {
      width: 2.25rem;
      height: 2.25rem;
      min-width: 0;
      padding: 0;
      justify-content: center;
      border: var(--hui-rim-width) solid var(--hui-rim);
      border-radius: 999px;
      background: var(--hui-control);
      color: var(--hui-ink);
      &:hover { background: var(--hui-control-hover); }
    }
    .portal-new-session-label, .portal-section-chevron { display: none; }
  }
  /* Hidden with its label, New chat's name shows as a tooltip on hover instead: Hermes' own
     (translated) aria-label, in the tooltip's look. */
  .portal-sidebar .portal-new-session > .portal-new-session-main {
    position: relative;
    overflow: visible;
    &::after {
      content: attr(aria-label);
      position: absolute;
      z-index: 50;
      inset-block-start: calc(100% + 0.375rem);
      inset-inline-end: 0;
      padding: 0.25rem 0.5rem;
      border: var(--hui-rim-width) solid var(--hui-tooltip-rim);
      border-radius: var(--hui-radius-control);
      background: var(--hui-tooltip);
      color: var(--hui-tooltip-ink);
      font-size: var(--hui-text-tiny);
      line-height: 1rem;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      transition: opacity 120ms ease 0s;
    }
    &:hover::after { opacity: 1; transition-delay: 500ms; }
  }

  /* No Agents heading: the list starts under the header. While there are no group chats, Hermes
     puts New group chat on that heading; it moves up beside New chat as one more circle. */
  [data-slot='agent-section'] > .portal-section-header {
    min-height: 0;
    padding: 0;
    > .portal-section-title { display: none; }
    > .portal-section-action {
      position: absolute;
      z-index: 2;
      top: 1rem; /* its reference box starts a little higher than New chat's */
      inset-inline-end: calc(var(--portal-sidebar-head-end) + 2.75rem);
      width: 2.25rem;
      height: 2.25rem;
      border: var(--hui-rim-width) solid var(--hui-rim);
      border-radius: 999px;
      background: var(--hui-control);
      color: var(--hui-ink);
      -webkit-app-region: no-drag;
      &:hover { background: var(--hui-control-hover); }
    }
  }

  /* Room at the header's end for the circles moved into it: New chat, its agent picker, New group chat. */
  .portal-sidebar-content {
    --flint-head-room: 0rem;
    &:has(> .portal-new-session:not([hidden])) { --flint-head-room: 2.75rem; }
    &:has(> .portal-new-session:not([hidden]) .portal-new-session-picker) { --flint-head-room: 5.5rem; }
    &:has([data-slot='agent-section'] > .portal-section-header > .portal-section-action) {
      --flint-head-room: 5.5rem;
      /* The picker, when there is one, goes past New group chat. */
      .portal-new-session-picker { margin-inline-end: 2.75rem; }
    }
    &:has([data-slot='agent-section'] > .portal-section-header > .portal-section-action):has(> .portal-new-session:not([hidden]) .portal-new-session-picker) { --flint-head-room: 8.25rem; }
  }
  .portal-sidebar-head [data-slot='portal-sidebar-head-actions'] { margin-inline-end: var(--flint-head-room); }

  /* Composer: + and the mic are small grey circles inside the pill, Send the accent one, the model
     picker a pill. */
  [data-portal-composer] {
    :is(.portal-composer-attach, .portal-composer-mic) {
      border: var(--hui-rim-width) solid var(--hui-rim);
      border-radius: 999px !important;
      background: var(--hui-hover-soft);
      color: var(--hui-muted);
      &:hover { background: var(--hui-hover); color: var(--hui-ink); }
    }
    .portal-composer-tools :is([data-testid='model-pill'], [data-testid='reasoning-pill']) { border-radius: 999px !important; }
  }

  /* Agent rows in the chats panel are roomier, about 58px, as Grok's bot rows are; the header drops
     to put its circles level with the window's traffic lights. */
  --portal-sidebar-agent-pad-block: 0.5rem;
  --portal-sidebar-head-top: 1.0625rem;

  /* Every card holds its rows the same distance in on all four sides, and a row's hover fill
     rounds by the card's radius less that distance, so the two corners run parallel. */
  --flint-card-gap: 0.375rem;
  --flint-row-radius: calc(var(--hui-radius-card) - var(--flint-card-gap));

  /* The details panel's sections sit on rimmed cards again (the base flattens them), held 16px
     inside the panel's edges with their text 14px in, under their heading by a clear gap. */
  .portal-overview { --overview-inset: 0.875rem; }
  .portal-overview-section { gap: 0.625rem; }
  .portal-overview-item-filters { margin-block-end: 0; }
  /* Its cards round by less than a reply's, so a one-line card (an empty list) reads as a card,
     not a pill. */
  .portal-overview {
    --flint-panel-card-radius: 12px;
    --flint-row-radius: calc(var(--flint-panel-card-radius) - var(--flint-card-gap));
  }
  .portal-overview-empty { padding-block: 0.25rem; }
  :is(.portal-overview-card, .portal-overview-screen) {
    margin-inline: 0;
    border-radius: var(--flint-panel-card-radius);
    padding: var(--flint-card-gap) var(--overview-inset);
    border: var(--hui-rim-width) solid var(--hui-rim);
    background: var(--hui-raised);
    /* Rows stop short of the card's sides by the gap, their text still on the panel's text edge. */
    .portal-overview-row {
      --flint-row-bleed: calc(var(--overview-inset) - var(--flint-card-gap));
      width: calc(100% + 2 * var(--flint-row-bleed));
      margin-inline: calc(-1 * var(--flint-row-bleed));
      padding-inline: var(--flint-row-bleed);
      border-radius: var(--flint-row-radius);
    }
  }

  /* ── The rim: the composer, menus, cards and the jump-to-bottom button share one hairline. ── */
  [data-portal-composer] [data-slot='composer-surface'] { border-width: var(--hui-rim-width); }
  :is([data-slot='dropdown-menu-content'], [data-slot='context-menu-content'], [data-slot='select-content'], [data-slot='popover-content']) {
    border-width: var(--hui-rim-width);
  }
  --hui-menu-rule: var(--hui-rim);

  /* Buttons with a label are pills, as Share and Next are: filled, rimmed, never square. */
  :is(button, a)[data-size][data-variant]:is([data-variant='secondary'], [data-variant='outline'], [data-variant='default']):not([data-size^='icon'], [aria-haspopup], [data-slot='select-trigger']) {
    border-radius: 999px !important;
  }
  :is(button, a)[data-size][data-variant]:is([data-variant='secondary'], [data-variant='outline']):not([data-size^='icon'], [aria-haspopup], [data-slot='select-trigger']) {
    border: var(--hui-rim-width) solid var(--hui-rim);
  }

  /* ── Replies sit on cards, as wide as their text up to the column. Only the reply text: thinking,
     tool rows and the work summary stay on the canvas. ── */
  [data-slot='aui_assistant-message-content'] .aui-md:not(
    [data-slot='aui_reasoning-text'], .aui-md .aui-md, [data-tool-group] *, [data-tool-row] *
  ) {
    width: fit-content;
    max-width: 100%;
    padding: 0.625rem 0.875rem 0.6875rem 0.625rem;
    border: var(--hui-rim-width) solid var(--hui-rim);
    background: var(--hui-raised);
    border-radius: var(--hui-radius-card);
    & + .aui-md { margin-top: 0.375rem; }

    /* On the card, code and tables step back down to the canvas. */
    :is([data-slot='code-card'], .aui-md-table) { background: var(--hui-canvas); border-radius: calc(var(--hui-radius-card) - 8px); }
    :not(pre) > code { background: var(--hui-canvas); }
  }

  /* ── Settings and pages: rows grouped into rimmed cards with no rules between them, the way
     the base's flat lists are not. A card inside a card still yields to its outer one. ── */
  [data-page-surface] :is(.portal-card:not([data-bleed='false']), .global-settings-card, .global-settings-disclosure, .agent-settings-card, .agent-settings-instructions):not(:is(.portal-card, .global-settings-disclosure-body) *),
  [data-page-surface] [data-slot='overlay-main'] :is(.global-settings-disclosure, .discovery-theme-controls):not(:is(.portal-card, .global-settings-disclosure-body) *) {
    padding-block: var(--flint-card-gap);
    border: var(--hui-rim-width) solid var(--hui-rim);
    background: var(--hui-raised);
    --portal-stroke-divider: var(--hui-rim);
    --portal-settings-divider: var(--hui-rim);
  }
  /* Rows keep a rule between them, a hairline inset to the text as the cards' padding sets it. */
  :is(.global-settings-card [data-slot='settings-row'] + [data-slot='settings-row'], .global-settings-card > div + div, .global-settings-disclosure-body [data-slot='settings-row'] + [data-slot='settings-row']) {
    border-top-width: var(--hui-rim-width);
  }
  /* Dropdowns on a card take the card's own fill, drawn only by their rim. */
  [data-page-surface] :is([data-slot='select-trigger'], button[aria-haspopup][data-variant]:not([data-size^='icon'])) {
    border: var(--hui-rim-width) solid var(--hui-rim);
    background-color: transparent;
    &:hover { background-color: var(--hui-hover); }
  }
  /* A row's hover stops the card's gap short of its sides, as the card's padding stops it short of
     the top and bottom. */
  [data-page-surface] .portal-row-bleed-hover::before {
    inset: 0 calc(var(--flint-card-gap) - var(--portal-settings-inset));
    border-radius: var(--flint-row-radius);
  }
  /* A section's heading stands clear of its card (the base, with no card, tucks the rows under it). */
  [data-page-surface] .portal-section.portal-section:has(> :is(.portal-card, .global-settings-card, .global-settings-disclosure, .agent-settings-card)) { gap: 0.75rem; }

  /* Picked tabs and segments are pills. */
  :is(
    [data-slot='segmented-control'],
    .portal-page-tabs[data-variant='segmented'] .portal-page-tabs-list,
    .portal-overview-item-filters,
    .discovery-theme-modes
  ) {
    border-radius: 999px;
    > :is(button, label) { border-radius: 999px; }
  }
}

/* ───── Icons: Lucide over the pixel set ───── */
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel']:is([data-pixel-icon='a-arrow-up'],[data-pixel-icon='algorithm'],[data-pixel-icon='app-windows'],[data-pixel-icon='archive'],[data-pixel-icon='arrow-bar-down'],[data-pixel-icon='arrow-bar-left'],[data-pixel-icon='arrow-bar-right'],[data-pixel-icon='arrow-bar-up'],[data-pixel-icon='arrow-down'],[data-pixel-icon='arrow-left'],[data-pixel-icon='arrow-right'],[data-pixel-icon='arrow-right-box'],[data-pixel-icon='arrow-up'],[data-pixel-icon='arrow-up-box'],[data-pixel-icon='arrows-horizontal'],[data-pixel-icon='article'],[data-pixel-icon='at-sign'],[data-pixel-icon='attachment'],[data-pixel-icon='audio-waveform'],[data-pixel-icon='bell'],[data-pixel-icon='bell-off'],[data-pixel-icon='bell-ring'],[data-pixel-icon='blocks'],[data-pixel-icon='book-open'],[data-pixel-icon='bookmark'],[data-pixel-icon='bookmark-filled'],[data-pixel-icon='box'],[data-pixel-icon='braces'],[data-pixel-icon='bug'],[data-pixel-icon='bulletlist'],[data-pixel-icon='calendar'],[data-pixel-icon='camera'],[data-pixel-icon='cancel'],[data-pixel-icon='chart-line'],[data-pixel-icon='check'],[data-pixel-icon='check-double'],[data-pixel-icon='checkbox-on'],[data-pixel-icon='chevron-down'],[data-pixel-icon='chevron-left'],[data-pixel-icon='chevron-right'],[data-pixel-icon='chevron-up'],[data-pixel-icon='circle'],[data-pixel-icon='circle-info'],[data-pixel-icon='circle-question'],[data-pixel-icon='circle-square'],[data-pixel-icon='clipboard'],[data-pixel-icon='clock'],[data-pixel-icon='close'],[data-pixel-icon='cloud'],[data-pixel-icon='cloud-server'],[data-pixel-icon='code'],[data-pixel-icon='coins'],[data-pixel-icon='collapse'],[data-pixel-icon='colors-swatch'],[data-pixel-icon='comment'],[data-pixel-icon='comment-text'],[data-pixel-icon='compass'],[data-pixel-icon='computer'],[data-pixel-icon='copy'],[data-pixel-icon='copy-x'],[data-pixel-icon='corner-down-left'],[data-pixel-icon='corner-down-right'],[data-pixel-icon='corner-up-left'],[data-pixel-icon='cpu'],[data-pixel-icon='credit-card'],[data-pixel-icon='database'],[data-pixel-icon='date-time'],[data-pixel-icon='debug'],[data-pixel-icon='delete'],[data-pixel-icon='dock'],[data-pixel-icon='dog'],[data-pixel-icon='download'],[data-pixel-icon='external-link'],[data-pixel-icon='eye'],[data-pixel-icon='eye-off'],[data-pixel-icon='file'],[data-pixel-icon='file-text'],[data-pixel-icon='filter'],[data-pixel-icon='fire'],[data-pixel-icon='flag'],[data-pixel-icon='folder'],[data-pixel-icon='folder-plus'],[data-pixel-icon='forward'],[data-pixel-icon='gear'],[data-pixel-icon='gift'],[data-pixel-icon='git-branch'],[data-pixel-icon='git-commit'],[data-pixel-icon='git-merge'],[data-pixel-icon='git-pull-request'],[data-pixel-icon='github'],[data-pixel-icon='globe'],[data-pixel-icon='grid-2x2-2'],[data-pixel-icon='grid-3x3'],[data-pixel-icon='hash'],[data-pixel-icon='headphone'],[data-pixel-icon='heart'],[data-pixel-icon='home'],[data-pixel-icon='icon-category'],[data-pixel-icon='image'],[data-pixel-icon='inbox'],[data-pixel-icon='invert'],[data-pixel-icon='joystick'],[data-pixel-icon='key'],[data-pixel-icon='keyboard'],[data-pixel-icon='layout'],[data-pixel-icon='letter-a-circle'],[data-pixel-icon='library'],[data-pixel-icon='lightbulb'],[data-pixel-icon='link'],[data-pixel-icon='list-box'],[data-pixel-icon='loader'],[data-pixel-icon='lock'],[data-pixel-icon='login'],[data-pixel-icon='mail'],[data-pixel-icon='mail-open'],[data-pixel-icon='map-pin'],[data-pixel-icon='menu'],[data-pixel-icon='message'],[data-pixel-icon='message-plus'],[data-pixel-icon='message-text'],[data-pixel-icon='mic'],[data-pixel-icon='mic-off'],[data-pixel-icon='minus'],[data-pixel-icon='minus-box'],[data-pixel-icon='modem'],[data-pixel-icon='monitor'],[data-pixel-icon='moon'],[data-pixel-icon='more-horizontal'],[data-pixel-icon='more-vertical'],[data-pixel-icon='move'],[data-pixel-icon='note'],[data-pixel-icon='notebook'],[data-pixel-icon='package'],[data-pixel-icon='pause'],[data-pixel-icon='pen-square'],[data-pixel-icon='pencil'],[data-pixel-icon='play'],[data-pixel-icon='plug'],[data-pixel-icon='plus'],[data-pixel-icon='plus-box'],[data-pixel-icon='power'],[data-pixel-icon='proportions'],[data-pixel-icon='qr-code'],[data-pixel-icon='radio'],[data-pixel-icon='redo'],[data-pixel-icon='refresh'],[data-pixel-icon='robot'],[data-pixel-icon='save'],[data-pixel-icon='scale'],[data-pixel-icon='script'],[data-pixel-icon='search'],[data-pixel-icon='section'],[data-pixel-icon='section-copy'],[data-pixel-icon='send'],[data-pixel-icon='server'],[data-pixel-icon='settings-2'],[data-pixel-icon='settings-cog'],[data-pixel-icon='share'],[data-pixel-icon='shield'],[data-pixel-icon='sidebar-right'],[data-pixel-icon='sliders-horizontal'],[data-pixel-icon='smartphone'],[data-pixel-icon='smile'],[data-pixel-icon='sort-horizontal'],[data-pixel-icon='sparkle'],[data-pixel-icon='square'],[data-pixel-icon='square-alert'],[data-pixel-icon='square-cursor'],[data-pixel-icon='star'],[data-pixel-icon='star-filled'],[data-pixel-icon='stop'],[data-pixel-icon='stop-solid'],[data-pixel-icon='sun'],[data-pixel-icon='target'],[data-pixel-icon='terminal'],[data-pixel-icon='test-tube'],[data-pixel-icon='text-colums'],[data-pixel-icon='tools'],[data-pixel-icon='trash'],[data-pixel-icon='tv'],[data-pixel-icon='undo'],[data-pixel-icon='unlink'],[data-pixel-icon='unlock'],[data-pixel-icon='upload'],[data-pixel-icon='user'],[data-pixel-icon='user-minus'],[data-pixel-icon='user-plus'],[data-pixel-icon='users'],[data-pixel-icon='volume-2'],[data-pixel-icon='volume-x'],[data-pixel-icon='warning-diamond'],[data-pixel-icon='window-frame'],[data-pixel-icon='zap'],[data-pixel-icon='zap-filled'],[data-pixel-icon='zoom-in'],[data-pixel-icon='zoom-out']){background-color:currentColor;-webkit-mask:var(--hermui-icon) center/100% 100% no-repeat;mask:var(--hermui-icon) center/100% 100% no-repeat;shape-rendering:auto;overflow:visible}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel']:is([data-pixel-icon='a-arrow-up'],[data-pixel-icon='algorithm'],[data-pixel-icon='app-windows'],[data-pixel-icon='archive'],[data-pixel-icon='arrow-bar-down'],[data-pixel-icon='arrow-bar-left'],[data-pixel-icon='arrow-bar-right'],[data-pixel-icon='arrow-bar-up'],[data-pixel-icon='arrow-down'],[data-pixel-icon='arrow-left'],[data-pixel-icon='arrow-right'],[data-pixel-icon='arrow-right-box'],[data-pixel-icon='arrow-up'],[data-pixel-icon='arrow-up-box'],[data-pixel-icon='arrows-horizontal'],[data-pixel-icon='article'],[data-pixel-icon='at-sign'],[data-pixel-icon='attachment'],[data-pixel-icon='audio-waveform'],[data-pixel-icon='bell'],[data-pixel-icon='bell-off'],[data-pixel-icon='bell-ring'],[data-pixel-icon='blocks'],[data-pixel-icon='book-open'],[data-pixel-icon='bookmark'],[data-pixel-icon='bookmark-filled'],[data-pixel-icon='box'],[data-pixel-icon='braces'],[data-pixel-icon='bug'],[data-pixel-icon='bulletlist'],[data-pixel-icon='calendar'],[data-pixel-icon='camera'],[data-pixel-icon='cancel'],[data-pixel-icon='chart-line'],[data-pixel-icon='check'],[data-pixel-icon='check-double'],[data-pixel-icon='checkbox-on'],[data-pixel-icon='chevron-down'],[data-pixel-icon='chevron-left'],[data-pixel-icon='chevron-right'],[data-pixel-icon='chevron-up'],[data-pixel-icon='circle'],[data-pixel-icon='circle-info'],[data-pixel-icon='circle-question'],[data-pixel-icon='circle-square'],[data-pixel-icon='clipboard'],[data-pixel-icon='clock'],[data-pixel-icon='close'],[data-pixel-icon='cloud'],[data-pixel-icon='cloud-server'],[data-pixel-icon='code'],[data-pixel-icon='coins'],[data-pixel-icon='collapse'],[data-pixel-icon='colors-swatch'],[data-pixel-icon='comment'],[data-pixel-icon='comment-text'],[data-pixel-icon='compass'],[data-pixel-icon='computer'],[data-pixel-icon='copy'],[data-pixel-icon='copy-x'],[data-pixel-icon='corner-down-left'],[data-pixel-icon='corner-down-right'],[data-pixel-icon='corner-up-left'],[data-pixel-icon='cpu'],[data-pixel-icon='credit-card'],[data-pixel-icon='database'],[data-pixel-icon='date-time'],[data-pixel-icon='debug'],[data-pixel-icon='delete'],[data-pixel-icon='dock'],[data-pixel-icon='dog'],[data-pixel-icon='download'],[data-pixel-icon='external-link'],[data-pixel-icon='eye'],[data-pixel-icon='eye-off'],[data-pixel-icon='file'],[data-pixel-icon='file-text'],[data-pixel-icon='filter'],[data-pixel-icon='fire'],[data-pixel-icon='flag'],[data-pixel-icon='folder'],[data-pixel-icon='folder-plus'],[data-pixel-icon='forward'],[data-pixel-icon='gear'],[data-pixel-icon='gift'],[data-pixel-icon='git-branch'],[data-pixel-icon='git-commit'],[data-pixel-icon='git-merge'],[data-pixel-icon='git-pull-request'],[data-pixel-icon='github'],[data-pixel-icon='globe'],[data-pixel-icon='grid-2x2-2'],[data-pixel-icon='grid-3x3'],[data-pixel-icon='hash'],[data-pixel-icon='headphone'],[data-pixel-icon='heart'],[data-pixel-icon='home'],[data-pixel-icon='icon-category'],[data-pixel-icon='image'],[data-pixel-icon='inbox'],[data-pixel-icon='invert'],[data-pixel-icon='joystick'],[data-pixel-icon='key'],[data-pixel-icon='keyboard'],[data-pixel-icon='layout'],[data-pixel-icon='letter-a-circle'],[data-pixel-icon='library'],[data-pixel-icon='lightbulb'],[data-pixel-icon='link'],[data-pixel-icon='list-box'],[data-pixel-icon='loader'],[data-pixel-icon='lock'],[data-pixel-icon='login'],[data-pixel-icon='mail'],[data-pixel-icon='mail-open'],[data-pixel-icon='map-pin'],[data-pixel-icon='menu'],[data-pixel-icon='message'],[data-pixel-icon='message-plus'],[data-pixel-icon='message-text'],[data-pixel-icon='mic'],[data-pixel-icon='mic-off'],[data-pixel-icon='minus'],[data-pixel-icon='minus-box'],[data-pixel-icon='modem'],[data-pixel-icon='monitor'],[data-pixel-icon='moon'],[data-pixel-icon='more-horizontal'],[data-pixel-icon='more-vertical'],[data-pixel-icon='move'],[data-pixel-icon='note'],[data-pixel-icon='notebook'],[data-pixel-icon='package'],[data-pixel-icon='pause'],[data-pixel-icon='pen-square'],[data-pixel-icon='pencil'],[data-pixel-icon='play'],[data-pixel-icon='plug'],[data-pixel-icon='plus'],[data-pixel-icon='plus-box'],[data-pixel-icon='power'],[data-pixel-icon='proportions'],[data-pixel-icon='qr-code'],[data-pixel-icon='radio'],[data-pixel-icon='redo'],[data-pixel-icon='refresh'],[data-pixel-icon='robot'],[data-pixel-icon='save'],[data-pixel-icon='scale'],[data-pixel-icon='script'],[data-pixel-icon='search'],[data-pixel-icon='section'],[data-pixel-icon='section-copy'],[data-pixel-icon='send'],[data-pixel-icon='server'],[data-pixel-icon='settings-2'],[data-pixel-icon='settings-cog'],[data-pixel-icon='share'],[data-pixel-icon='shield'],[data-pixel-icon='sidebar-right'],[data-pixel-icon='sliders-horizontal'],[data-pixel-icon='smartphone'],[data-pixel-icon='smile'],[data-pixel-icon='sort-horizontal'],[data-pixel-icon='sparkle'],[data-pixel-icon='square'],[data-pixel-icon='square-alert'],[data-pixel-icon='square-cursor'],[data-pixel-icon='star'],[data-pixel-icon='star-filled'],[data-pixel-icon='stop'],[data-pixel-icon='stop-solid'],[data-pixel-icon='sun'],[data-pixel-icon='target'],[data-pixel-icon='terminal'],[data-pixel-icon='test-tube'],[data-pixel-icon='text-colums'],[data-pixel-icon='tools'],[data-pixel-icon='trash'],[data-pixel-icon='tv'],[data-pixel-icon='undo'],[data-pixel-icon='unlink'],[data-pixel-icon='unlock'],[data-pixel-icon='upload'],[data-pixel-icon='user'],[data-pixel-icon='user-minus'],[data-pixel-icon='user-plus'],[data-pixel-icon='users'],[data-pixel-icon='volume-2'],[data-pixel-icon='volume-x'],[data-pixel-icon='warning-diamond'],[data-pixel-icon='window-frame'],[data-pixel-icon='zap'],[data-pixel-icon='zap-filled'],[data-pixel-icon='zoom-in'],[data-pixel-icon='zoom-out'])>*{visibility:hidden}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='a-arrow-up']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m14 11 4-4 4 4'/%3E%3Cpath d='M18 16V7'/%3E%3Cpath d='m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16'/%3E%3Cpath d='M3.304 13h6.392'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='algorithm']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='8' height='8' x='3' y='3' rx='2'/%3E%3Cpath d='M7 11v4a2 2 0 0 0 2 2h4'/%3E%3Crect width='8' height='8' x='13' y='13' rx='2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='app-windows']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='2' y='4' width='20' height='16' rx='2'/%3E%3Cpath d='M14 4v4'/%3E%3Cpath d='M18 4v4'/%3E%3Cpath d='M2 8h20'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='archive']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='20' height='5' x='2' y='3' rx='1'/%3E%3Cpath d='M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8'/%3E%3Cpath d='M10 12h4'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='arrow-bar-down']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 17V3'/%3E%3Cpath d='m6 11 6 6 6-6'/%3E%3Cpath d='M19 21H5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='arrow-bar-left']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 19V5'/%3E%3Cpath d='m13 6-6 6 6 6'/%3E%3Cpath d='M7 12h14'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='arrow-bar-right']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M17 12H3'/%3E%3Cpath d='m11 18 6-6-6-6'/%3E%3Cpath d='M21 5v14'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='arrow-bar-up']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 3h14'/%3E%3Cpath d='m18 13-6-6-6 6'/%3E%3Cpath d='M12 7v14'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='arrow-down']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 5v14'/%3E%3Cpath d='m19 12-7 7-7-7'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='arrow-left']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m12 19-7-7 7-7'/%3E%3Cpath d='M19 12H5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='arrow-right']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14'/%3E%3Cpath d='m12 5 7 7-7 7'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='arrow-right-box']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='M8 12h8'/%3E%3Cpath d='m12 16 4-4-4-4'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='arrow-up']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12 7-7 7 7'/%3E%3Cpath d='M12 19V5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='arrow-up-box']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='m16 12-4-4-4 4'/%3E%3Cpath d='M12 16V8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='arrows-horizontal']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z'/%3E%3Cpath d='M9 10h6'/%3E%3Cpath d='M12 13V7'/%3E%3Cpath d='M9 17h6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='article']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 18h-5'/%3E%3Cpath d='M18 14h-8'/%3E%3Cpath d='M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2'/%3E%3Crect width='8' height='4' x='10' y='6' rx='1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='at-sign']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='4'/%3E%3Cpath d='M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='attachment']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='audio-waveform']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='bell']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10.268 21a2 2 0 0 0 3.464 0'/%3E%3Cpath d='M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='bell-off']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10.268 21a2 2 0 0 0 3.464 0'/%3E%3Cpath d='M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742'/%3E%3Cpath d='m2 2 20 20'/%3E%3Cpath d='M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='bell-ring']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10.268 21a2 2 0 0 0 3.464 0'/%3E%3Cpath d='M22 8c0-2.3-.8-4.3-2-6'/%3E%3Cpath d='M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326'/%3E%3Cpath d='M4 2C2.8 3.7 2 5.7 2 8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='blocks']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2'/%3E%3Crect x='14' y='2' width='8' height='8' rx='1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='book-open']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 5v16'/%3E%3Cpath d='M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='bookmark']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='bookmark-filled']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='box']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z'/%3E%3Cpath d='m3.3 7 8.7 5 8.7-5'/%3E%3Cpath d='M12 22V12'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='braces']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1'/%3E%3Cpath d='M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='bug']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 20v-9'/%3E%3Cpath d='M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z'/%3E%3Cpath d='M14.12 3.88 16 2'/%3E%3Cpath d='M21 21a4 4 0 0 0-3.81-4'/%3E%3Cpath d='M21 5a4 4 0 0 1-3.55 3.97'/%3E%3Cpath d='M22 13h-4'/%3E%3Cpath d='M3 21a4 4 0 0 1 3.81-4'/%3E%3Cpath d='M3 5a4 4 0 0 0 3.55 3.97'/%3E%3Cpath d='M6 13H2'/%3E%3Cpath d='m8 2 1.88 1.88'/%3E%3Cpath d='M9 7.13V6a3 3 0 1 1 6 0v1.13'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='bulletlist']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 5h.01'/%3E%3Cpath d='M3 12h.01'/%3E%3Cpath d='M3 19h.01'/%3E%3Cpath d='M8 5h13'/%3E%3Cpath d='M8 12h13'/%3E%3Cpath d='M8 19h13'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='calendar']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M8 2v3'/%3E%3Cpath d='M16 2v3'/%3E%3Crect x='3' y='3' width='18' height='18' rx='2'/%3E%3Cpath d='M3 9h18'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='camera']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z'/%3E%3Ccircle cx='12' cy='13' r='3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='cancel']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='M4.929 4.929 19.07 19.071'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='chart-line']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 3v16a2 2 0 0 0 2 2h16'/%3E%3Cpath d='m19 9-5 5-4-4-3 3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='check']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='check-double']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M18 6 7 17l-5-5'/%3E%3Cpath d='m22 10-7.5 7.5L13 16'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='checkbox-on']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='m16 9-5.5 5.5L8 12'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='chevron-down']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='chevron-left']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m15 18-6-6 6-6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='chevron-right']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m9 18 6-6-6-6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='chevron-up']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m18 15-6-6-6 6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='circle']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='circle-info']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='M12 16v-4'/%3E%3Cpath d='M12 8h.01'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='circle-question']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5'/%3E%3Cpath d='M12 17h.01'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='circle-square']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Crect x='9' y='9' width='6' height='6' rx='1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='clipboard']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='8' height='4' x='8' y='2' rx='1' ry='1'/%3E%3Cpath d='M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='clock']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='M12 6v6l4 2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='close']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M18 6 6 18'/%3E%3Cpath d='m6 6 12 12'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='cloud']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='cloud-server']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='20' height='8' x='2' y='2' rx='2' ry='2'/%3E%3Crect width='20' height='8' x='2' y='14' rx='2' ry='2'/%3E%3Cline x1='6' x2='6.01' y1='6' y2='6'/%3E%3Cline x1='6' x2='6.01' y1='18' y2='18'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='code']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m16 18 6-6-6-6'/%3E%3Cpath d='m8 6-6 6 6 6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='coins']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M13.744 17.736a6 6 0 1 1-7.48-7.48'/%3E%3Cpath d='M15 6h1v4'/%3E%3Cpath d='m6.134 14.768.866-.5 2 3.464'/%3E%3Ccircle cx='16' cy='8' r='6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='collapse']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m7 20 5-5 5 5'/%3E%3Cpath d='m7 4 5 5 5-5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='colors-swatch']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z'/%3E%3Ccircle cx='13.5' cy='6.5' r='.5' fill='currentColor'/%3E%3Ccircle cx='17.5' cy='10.5' r='.5' fill='currentColor'/%3E%3Ccircle cx='6.5' cy='12.5' r='.5' fill='currentColor'/%3E%3Ccircle cx='8.5' cy='7.5' r='.5' fill='currentColor'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='comment']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='comment-text']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z'/%3E%3Cpath d='M7 11h10'/%3E%3Cpath d='M7 15h6'/%3E%3Cpath d='M7 7h8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='compass']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='computer']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='20' height='14' x='2' y='3' rx='2'/%3E%3Cline x1='8' x2='16' y1='21' y2='21'/%3E%3Cline x1='12' x2='12' y1='17' y2='21'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='copy']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='14' height='14' x='8' y='8' rx='2' ry='2'/%3E%3Cpath d='M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='copy-x']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2'/%3E%3Crect x='8' y='8' width='14' height='14' rx='2'/%3E%3Cpath d='m12.5 12.5 5 5'/%3E%3Cpath d='m12.5 17.5 5-5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='corner-down-left']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 4v7a4 4 0 0 1-4 4H4'/%3E%3Cpath d='m9 10-5 5 5 5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='corner-down-right']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m15 10 5 5-5 5'/%3E%3Cpath d='M4 4v7a4 4 0 0 0 4 4h12'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='corner-up-left']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 20v-7a4 4 0 0 0-4-4H4'/%3E%3Cpath d='M9 14 4 9l5-5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='cpu']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 20v2'/%3E%3Cpath d='M12 2v2'/%3E%3Cpath d='M17 20v2'/%3E%3Cpath d='M17 2v2'/%3E%3Cpath d='M2 12h2'/%3E%3Cpath d='M2 17h2'/%3E%3Cpath d='M2 7h2'/%3E%3Cpath d='M20 12h2'/%3E%3Cpath d='M20 17h2'/%3E%3Cpath d='M20 7h2'/%3E%3Cpath d='M7 20v2'/%3E%3Cpath d='M7 2v2'/%3E%3Crect x='4' y='4' width='16' height='16' rx='2'/%3E%3Crect x='8' y='8' width='8' height='8' rx='1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='credit-card']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='20' height='14' x='2' y='5' rx='2'/%3E%3Cline x1='2' x2='22' y1='10' y2='10'/%3E%3Cpath d='M6 14h2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='database']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cellipse cx='12' cy='5' rx='9' ry='3'/%3E%3Cpath d='M3 5v14a9 3 0 0 0 18 0V5'/%3E%3Cpath d='M3 12a9 3 0 0 0 18 0'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='date-time']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M16 2v3'/%3E%3Cpath d='M17 15.5v1.7l1 .625'/%3E%3Cpath d='M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935'/%3E%3Cpath d='M3 9h9.873'/%3E%3Cpath d='M8 2v3'/%3E%3Ccircle cx='17' cy='17' r='5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='debug']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M14.12 3.88 16 2'/%3E%3Cpath d='M18 11.204V11a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4v3a6 6 0 0 0 6 6v-9'/%3E%3Cpath d='M21 5a4 4 0 0 1-3.55 3.97'/%3E%3Cpath d='M21.033 17.44a.65.65 0 0 1 0 1.12l-4.065 2.352a.65.65 0 0 1-.968-.56v-4.704a.65.65 0 0 1 .967-.56z'/%3E%3Cpath d='M3 21a4 4 0 0 1 3.81-4'/%3E%3Cpath d='M3 5a4 4 0 0 0 3.55 3.97'/%3E%3Cpath d='M6 13H2'/%3E%3Cpath d='m8 2 1.88 1.88'/%3E%3Cpath d='M9 7.13V6a3 3 0 0 1 6 0v1.13'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='delete']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z'/%3E%3Cpath d='m12 9 6 6'/%3E%3Cpath d='m18 9-6 6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='dock']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='M9 3v18'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='dog']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M11.25 16.25h1.5L12 17z'/%3E%3Cpath d='M16 14v.5'/%3E%3Cpath d='M4.42 11.247A13.2 13.2 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.7 11.7 0 0 0-.493-3.309'/%3E%3Cpath d='M8 14v.5'/%3E%3Cpath d='M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.5 7.5 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='download']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 15V3'/%3E%3Cpath d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/%3E%3Cpath d='m7 10 5 5 5-5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='external-link']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 3h6v6'/%3E%3Cpath d='M10 14 21 3'/%3E%3Cpath d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='eye']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0'/%3E%3Ccircle cx='12' cy='12' r='3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='eye-off']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49'/%3E%3Cpath d='M14.084 14.158a3 3 0 0 1-4.242-4.242'/%3E%3Cpath d='M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143'/%3E%3Cpath d='m2 2 20 20'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='file']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z'/%3E%3Cpath d='M14 2v5a1 1 0 0 0 1 1h5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='file-text']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z'/%3E%3Cpath d='M14 2v5a1 1 0 0 0 1 1h5'/%3E%3Cpath d='M10 9H8'/%3E%3Cpath d='M16 13H8'/%3E%3Cpath d='M16 17H8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='filter']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2 5h20'/%3E%3Cpath d='M6 12h12'/%3E%3Cpath d='M9 19h6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='fire']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='flag']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='folder']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='folder-plus']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 10v6'/%3E%3Cpath d='M9 13h6'/%3E%3Cpath d='M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='forward']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m15 17 5-5-5-5'/%3E%3Cpath d='M4 18v-2a4 4 0 0 1 4-4h12'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='gear']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915'/%3E%3Ccircle cx='12' cy='12' r='3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='gift']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 7v14'/%3E%3Cpath d='M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8'/%3E%3Cpath d='M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5'/%3E%3Crect x='3' y='7' width='18' height='4' rx='1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='git-branch']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 6a9 9 0 0 0-9 9V3'/%3E%3Ccircle cx='18' cy='6' r='3'/%3E%3Ccircle cx='6' cy='18' r='3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='git-commit']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='3'/%3E%3Cline x1='3' x2='9' y1='12' y2='12'/%3E%3Cline x1='15' x2='21' y1='12' y2='12'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='git-merge']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='18' cy='18' r='3'/%3E%3Ccircle cx='6' cy='6' r='3'/%3E%3Cpath d='M6 21V9a9 9 0 0 0 9 9'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='git-pull-request']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='18' cy='18' r='3'/%3E%3Ccircle cx='6' cy='6' r='3'/%3E%3Cpath d='M13 6h3a2 2 0 0 1 2 2v7'/%3E%3Cline x1='6' x2='6' y1='9' y2='21'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='github']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-1.5 -1.5 27 27'%3E%3Cpath d='M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='globe']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20'/%3E%3Cpath d='M2 12h20'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='grid-2x2-2']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='7' height='7' x='3' y='3' rx='1'/%3E%3Crect width='7' height='7' x='14' y='3' rx='1'/%3E%3Crect width='7' height='7' x='14' y='14' rx='1'/%3E%3Crect width='7' height='7' x='3' y='14' rx='1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='grid-3x3']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='M3 9h18'/%3E%3Cpath d='M3 15h18'/%3E%3Cpath d='M9 3v18'/%3E%3Cpath d='M15 3v18'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='hash']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='4' x2='20' y1='9' y2='9'/%3E%3Cline x1='4' x2='20' y1='15' y2='15'/%3E%3Cline x1='10' x2='8' y1='3' y2='21'/%3E%3Cline x1='16' x2='14' y1='3' y2='21'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='headphone']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='heart']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='home']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8'/%3E%3Cpath d='M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='icon-category']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z'/%3E%3Crect x='3' y='14' width='7' height='7' rx='1'/%3E%3Ccircle cx='17.5' cy='17.5' r='3.5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='image']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2' ry='2'/%3E%3Ccircle cx='9' cy='9' r='2'/%3E%3Cpath d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='inbox']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='22 12 16 12 14 15 10 15 8 12 2 12'/%3E%3Cpath d='M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='invert']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='M12 18a6 6 0 0 0 0-12z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='joystick']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z'/%3E%3Cpath d='M6 15v-2'/%3E%3Cpath d='M12 15V9'/%3E%3Ccircle cx='12' cy='6' r='3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='key']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m2 21 9.6-9.6'/%3E%3Cpath d='m7.5 15.5 2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19'/%3E%3Ccircle cx='15.5' cy='7.5' r='5.5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='keyboard']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10 8h.01'/%3E%3Cpath d='M12 12h.01'/%3E%3Cpath d='M14 8h.01'/%3E%3Cpath d='M16 12h.01'/%3E%3Cpath d='M18 8h.01'/%3E%3Cpath d='M6 8h.01'/%3E%3Cpath d='M7 16h10'/%3E%3Cpath d='M8 12h.01'/%3E%3Crect width='20' height='16' x='2' y='4' rx='2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='layout']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='7' height='18' x='3' y='3' rx='1'/%3E%3Crect width='7' height='7' x='14' y='3' rx='1'/%3E%3Crect width='7' height='7' x='14' y='14' rx='1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='letter-a-circle']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 4v16'/%3E%3Cpath d='M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2'/%3E%3Cpath d='M9 20h6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='library']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m16 6 4 14'/%3E%3Cpath d='M12 6v14'/%3E%3Cpath d='M8 8v12'/%3E%3Cpath d='M4 4v16'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='lightbulb']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5'/%3E%3Cpath d='M9 18h6'/%3E%3Cpath d='M10 22h4'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='link']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13'/%3E%3Cpath d='m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11'/%3E%3Cpath d='m9 15 6-6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='list-box']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 5h.01'/%3E%3Cpath d='M3 12h.01'/%3E%3Cpath d='M3 19h.01'/%3E%3Cpath d='M8 5h13'/%3E%3Cpath d='M8 12h13'/%3E%3Cpath d='M8 19h13'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='loader']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 12a9 9 0 1 1-6.219-8.56'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='lock']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='11' x='3' y='11' rx='2' ry='2'/%3E%3Cpath d='M7 11V7a5 5 0 0 1 10 0v4'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='login']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m10 17 5-5-5-5'/%3E%3Cpath d='M15 12H3'/%3E%3Cpath d='M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='mail']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'/%3E%3Crect x='2' y='4' width='20' height='16' rx='2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='mail-open']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0z'/%3E%3Cpath d='m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='map-pin']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0'/%3E%3Ccircle cx='12' cy='10' r='3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='menu']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 5h16'/%3E%3Cpath d='M4 12h16'/%3E%3Cpath d='M4 19h16'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='message']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='message-plus']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'/%3E%3Cpath d='M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='message-text']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z'/%3E%3Cpath d='M7 11h10'/%3E%3Cpath d='M7 15h6'/%3E%3Cpath d='M7 7h8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='mic']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 19v3'/%3E%3Cpath d='M19 10v2a7 7 0 0 1-14 0v-2'/%3E%3Crect x='9' y='2' width='6' height='13' rx='3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='mic-off']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 19v3'/%3E%3Cpath d='M15 9.34V5a3 3 0 0 0-5.68-1.33'/%3E%3Cpath d='M16.95 16.95A7 7 0 0 1 5 12v-2'/%3E%3Cpath d='M18.89 13.23A7 7 0 0 0 19 12v-2'/%3E%3Cpath d='m2 2 20 20'/%3E%3Cpath d='M9 9v3a3 3 0 0 0 5.12 2.12'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='minus']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='minus-box']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='M8 12h8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='modem']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='20' height='8' x='2' y='14' rx='2'/%3E%3Cpath d='M6.01 18H6'/%3E%3Cpath d='M10.01 18H10'/%3E%3Cpath d='M15 10v4'/%3E%3Cpath d='M17.84 7.17a4 4 0 0 0-5.66 0'/%3E%3Cpath d='M20.66 4.34a8 8 0 0 0-11.31 0'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='monitor']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='20' height='14' x='2' y='3' rx='2'/%3E%3Cline x1='8' x2='16' y1='21' y2='21'/%3E%3Cline x1='12' x2='12' y1='17' y2='21'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='moon']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='more-horizontal']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='1'/%3E%3Ccircle cx='19' cy='12' r='1'/%3E%3Ccircle cx='5' cy='12' r='1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='more-vertical']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='1'/%3E%3Ccircle cx='12' cy='5' r='1'/%3E%3Ccircle cx='12' cy='19' r='1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='move']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 2v20'/%3E%3Cpath d='m15 19-3 3-3-3'/%3E%3Cpath d='m19 9 3 3-3 3'/%3E%3Cpath d='M2 12h20'/%3E%3Cpath d='m5 9-3 3 3 3'/%3E%3Cpath d='m9 5 3-3 3 3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='note']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z'/%3E%3Cpath d='M15 3v5a1 1 0 0 0 1 1h5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='notebook']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2 6h4'/%3E%3Cpath d='M2 10h4'/%3E%3Cpath d='M2 14h4'/%3E%3Cpath d='M2 18h4'/%3E%3Crect width='16' height='20' x='4' y='2' rx='2'/%3E%3Cpath d='M16 2v20'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='package']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z'/%3E%3Cpath d='M12 22V12'/%3E%3Cpolyline points='3.29 7 12 12 20.71 7'/%3E%3Cpath d='m7.5 4.27 9 5.15'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='pause']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='3' width='5' height='18' rx='1'/%3E%3Crect x='5' y='3' width='5' height='18' rx='1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='pen-square']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7'/%3E%3Cpath d='M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='pencil']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z'/%3E%3Cpath d='m15 5 4 4'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='play']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='plug']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 22v-5'/%3E%3Cpath d='M15 8V2'/%3E%3Cpath d='M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z'/%3E%3Cpath d='M9 8V2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='plus']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14'/%3E%3Cpath d='M12 5v14'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='plus-box']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='M8 12h8'/%3E%3Cpath d='M12 8v8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='power']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 2v10'/%3E%3Cpath d='M18.4 6.6a9 9 0 1 1-12.77.04'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='proportions']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='20' height='16' x='2' y='4' rx='2'/%3E%3Cpath d='M12 9v11'/%3E%3Cpath d='M2 9h13a2 2 0 0 1 2 2v9'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='qr-code']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='5' height='5' x='3' y='3' rx='1'/%3E%3Crect width='5' height='5' x='16' y='3' rx='1'/%3E%3Crect width='5' height='5' x='3' y='16' rx='1'/%3E%3Cpath d='M21 16h-3a2 2 0 0 0-2 2v3'/%3E%3Cpath d='M21 21v.01'/%3E%3Cpath d='M12 7v3a2 2 0 0 1-2 2H7'/%3E%3Cpath d='M3 12h.01'/%3E%3Cpath d='M12 3h.01'/%3E%3Cpath d='M12 16v.01'/%3E%3Cpath d='M16 12h1'/%3E%3Cpath d='M21 12v.01'/%3E%3Cpath d='M12 21v-1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='radio']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M16.247 7.761a6 6 0 0 1 0 8.478'/%3E%3Cpath d='M19.075 4.933a10 10 0 0 1 0 14.134'/%3E%3Cpath d='M4.925 19.067a10 10 0 0 1 0-14.134'/%3E%3Cpath d='M7.753 16.239a6 6 0 0 1 0-8.478'/%3E%3Ccircle cx='12' cy='12' r='2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='redo']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 7v6h-6'/%3E%3Cpath d='M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='refresh']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8'/%3E%3Cpath d='M21 3v5h-5'/%3E%3Cpath d='M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16'/%3E%3Cpath d='M8 16H3v5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='robot']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 8V4H8'/%3E%3Crect width='16' height='12' x='4' y='8' rx='2'/%3E%3Cpath d='M2 14h2'/%3E%3Cpath d='M20 14h2'/%3E%3Cpath d='M15 13v2'/%3E%3Cpath d='M9 13v2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='save']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z'/%3E%3Cpath d='M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7'/%3E%3Cpath d='M7 3v4a1 1 0 0 0 1 1h7'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='scale']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3v18'/%3E%3Cpath d='m19 8 3 8a5 5 0 0 1-6 0zV7'/%3E%3Cpath d='M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1'/%3E%3Cpath d='m5 8 3 8a5 5 0 0 1-6 0zV7'/%3E%3Cpath d='M7 21h10'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='script']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 12h-5'/%3E%3Cpath d='M15 8h-5'/%3E%3Cpath d='M19 17V5a2 2 0 0 0-2-2H4'/%3E%3Cpath d='M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='search']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m21 21-4.34-4.34'/%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='section']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0'/%3E%3Cpath d='M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='section-copy']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='14' height='14' x='8' y='8' rx='2' ry='2'/%3E%3Cpath d='M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='send']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z'/%3E%3Cpath d='M20.7 3.3 9.34 14.66'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='server']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='20' height='8' x='2' y='2' rx='2' ry='2'/%3E%3Crect width='20' height='8' x='2' y='14' rx='2' ry='2'/%3E%3Cline x1='6' x2='6.01' y1='6' y2='6'/%3E%3Cline x1='6' x2='6.01' y1='18' y2='18'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='settings-2']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M14 17H5'/%3E%3Cpath d='M19 7h-9'/%3E%3Ccircle cx='17' cy='17' r='3'/%3E%3Ccircle cx='7' cy='7' r='3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='settings-cog']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915'/%3E%3Ccircle cx='12' cy='12' r='3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='share']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 2v13'/%3E%3Cpath d='m16 6-4-4-4 4'/%3E%3Cpath d='M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='shield']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='sidebar-right']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='M15 3v18'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='sliders-horizontal']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10 5H3'/%3E%3Cpath d='M12 19H3'/%3E%3Cpath d='M14 3v4'/%3E%3Cpath d='M16 17v4'/%3E%3Cpath d='M21 12h-9'/%3E%3Cpath d='M21 19h-5'/%3E%3Cpath d='M21 5h-7'/%3E%3Cpath d='M8 10v4'/%3E%3Cpath d='M8 12H3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='smartphone']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='6' y='2' width='12' height='20' rx='2' ry='2'/%3E%3Cpath d='M12 18h.01'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='smile']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 10V9'/%3E%3Cpath d='M16.472 15a6 6 0 0 1-8.943 0'/%3E%3Cpath d='M9 10V9'/%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='sort-horizontal']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M8 3 4 7l4 4'/%3E%3Cpath d='M4 7h16'/%3E%3Cpath d='m16 21 4-4-4-4'/%3E%3Cpath d='M20 17H4'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='sparkle']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='square']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='square-alert']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3'/%3E%3Cpath d='M12 9v4'/%3E%3Cpath d='M12 17h.01'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='square-cursor']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z'/%3E%3Cpath d='M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='star']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='star-filled']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='stop']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='stop-solid']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='sun']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='4'/%3E%3Cpath d='M12 2v2'/%3E%3Cpath d='M12 20v2'/%3E%3Cpath d='m4.93 4.93 1.41 1.41'/%3E%3Cpath d='m17.66 17.66 1.41 1.41'/%3E%3Cpath d='M2 12h2'/%3E%3Cpath d='M20 12h2'/%3E%3Cpath d='m6.34 17.66-1.41 1.41'/%3E%3Cpath d='m19.07 4.93-1.41 1.41'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='target']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Ccircle cx='12' cy='12' r='6'/%3E%3Ccircle cx='12' cy='12' r='2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='terminal']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 19h8'/%3E%3Cpath d='m4 17 6-6-6-6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='test-tube']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2'/%3E%3Cpath d='M8.5 2h7'/%3E%3Cpath d='M14.5 16h-5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='text-colums']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='M12 3v18'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='tools']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='trash']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10 11v6'/%3E%3Cpath d='M14 11v6'/%3E%3Cpath d='M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6'/%3E%3Cpath d='M3 6h18'/%3E%3Cpath d='M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='tv']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m17 2-5 5-5-5'/%3E%3Crect width='20' height='15' x='2' y='7' rx='2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='undo']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 7v6h6'/%3E%3Cpath d='M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='unlink']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13'/%3E%3Cpath d='m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11'/%3E%3Cpath d='M17 20v2'/%3E%3Cpath d='M2 7h2'/%3E%3Cpath d='M20 17h2'/%3E%3Cpath d='M7 2v2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='unlock']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='11' x='3' y='11' rx='2' ry='2'/%3E%3Cpath d='M7 11V7a5 5 0 0 1 9.9-1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='upload']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3v12'/%3E%3Cpath d='m17 8-5-5-5 5'/%3E%3Cpath d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='user']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2'/%3E%3Ccircle cx='12' cy='7' r='4'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='user-minus']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'/%3E%3Ccircle cx='9' cy='7' r='4'/%3E%3Cline x1='22' x2='16' y1='11' y2='11'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='user-plus']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'/%3E%3Ccircle cx='9' cy='7' r='4'/%3E%3Cline x1='19' x2='19' y1='8' y2='14'/%3E%3Cline x1='22' x2='16' y1='11' y2='11'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='users']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'/%3E%3Cpath d='M16 3.128a4 4 0 0 1 0 7.744'/%3E%3Cpath d='M22 21v-2a4 4 0 0 0-3-3.87'/%3E%3Ccircle cx='9' cy='7' r='4'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='volume-2']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z'/%3E%3Cpath d='M16 9a5 5 0 0 1 0 6'/%3E%3Cpath d='M19.364 18.364a9 9 0 0 0 0-12.728'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='volume-x']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z'/%3E%3Cpath d='m16.5 14.5 5-5'/%3E%3Cpath d='m16.5 9.5 5 5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='warning-diamond']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 16h.01'/%3E%3Cpath d='M12 8v4'/%3E%3Cpath d='M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='window-frame']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='20' height='16' x='2' y='4' rx='2'/%3E%3Cpath d='M6 8h.01'/%3E%3Cpath d='M10 8h.01'/%3E%3Cpath d='M14 8h.01'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='zap']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='zap-filled']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='zoom-in']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cline x1='21' x2='16.65' y1='21' y2='16.65'/%3E%3Cline x1='11' x2='11' y1='8' y2='14'/%3E%3Cline x1='8' x2='14' y1='11' y2='11'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon='zoom-out']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cline x1='21' x2='16.65' y1='21' y2='16.65'/%3E%3Cline x1='8' x2='14' y1='11' y2='11'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) svg[data-icon-set='pixel'][data-pixel-icon].portal-new-session-icon{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7'/%3E%3Cpath d='M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .portal-sidebar-head svg[data-icon-set='pixel'][data-pixel-icon='filter']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2.5 4.2h19M5.5 12h13M8.5 19.8h7'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .portal-sidebar-head svg[data-icon-set='pixel'][data-pixel-icon='search']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m21 21-4.34-4.34'/%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .portal-sidebar-head svg[data-icon-set='pixel'][data-pixel-icon='check-double']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M18 6 7 17l-5-5'/%3E%3Cpath d='m22 10-7.5 7.5L13 16'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-nav-spot='capabilities'] svg[data-icon-set='pixel'].codicon-symbol-misc{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 22v-5'/%3E%3Cpath d='M15 8V2'/%3E%3Cpath d='M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z'/%3E%3Cpath d='M9 8V2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .portal-nav-row:not([data-nav-spot]) svg[data-icon-set='pixel'].codicon-plug{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5'/%3E%3Cpath d='M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244'/%3E%3Cpath d='M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-nav-spot='artifacts'] svg[data-icon-set='pixel'].codicon-files{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m16 6 4 14'/%3E%3Cpath d='M12 6v14'/%3E%3Cpath d='M8 8v12'/%3E%3Cpath d='M4 4v16'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-nav-spot='plugin'] svg[data-icon-set='pixel'].codicon-project{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='M8 7v7'/%3E%3Cpath d='M12 7v4'/%3E%3Cpath d='M16 7v9'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-nav-spot='plugin'] svg[data-icon-set='pixel'].codicon-plug{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2'/%3E%3Crect x='14' y='2' width='8' height='8' rx='1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint'])  svg[data-icon-set='pixel'].discovery-welcome-glyph.codicon-symbol-misc{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 22v-5'/%3E%3Cpath d='M15 8V2'/%3E%3Cpath d='M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z'/%3E%3Cpath d='M9 8V2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .new-session-option-tile svg[data-icon-set='pixel'].codicon-circle-outline{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14'/%3E%3Cpath d='M12 5v14'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-tour='nav-billing'] svg[data-icon-set='pixel']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='20' height='14' x='2' y='5' rx='2'/%3E%3Cline x1='2' x2='22' y1='10' y2='10'/%3E%3Cpath d='M6 14h2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-tour='nav-usage'] svg[data-icon-set='pixel']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 3v16a2 2 0 0 0 2 2h16'/%3E%3Cpath d='M18 17V9'/%3E%3Cpath d='M13 17V5'/%3E%3Cpath d='M8 17v-3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-tour='nav-system'] svg[data-icon-set='pixel']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .settings-home-row svg[data-icon-set='pixel'].settings-home-row-icon[data-pixel-icon='users']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='20' height='14' x='2' y='5' rx='2'/%3E%3Cline x1='2' x2='22' y1='10' y2='10'/%3E%3Cpath d='M6 14h2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .settings-home-row svg[data-icon-set='pixel'].settings-home-row-icon[data-pixel-icon='coins']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 3v16a2 2 0 0 0 2 2h16'/%3E%3Cpath d='M18 17V9'/%3E%3Cpath d='M13 17V5'/%3E%3Cpath d='M8 17v-3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .settings-home-row svg[data-icon-set='pixel'].settings-home-row-icon[data-pixel-icon='chart-line']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .portal-simple-panel-toggle svg[data-icon-set='pixel'][data-pixel-icon='sidebar-right']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='.9' y='2.4' width='22.2' height='19.2' rx='3.5'/%3E%3Cpath d='M17.8 8.6v6.8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='portal-side-panel-toggle'] svg[data-icon-set='pixel'][data-pixel-icon='sidebar-right']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='.9' y='2.4' width='22.2' height='19.2' rx='3.5'/%3E%3Cpath d='M17.8 8.6v6.8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='portal-panel-new-tab'] svg[data-icon-set='pixel'][data-pixel-icon='plus']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.1 12h17.8M12 3.1v17.8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='portal-panel-add-tool'] svg[data-icon-set='pixel'][data-pixel-icon='plus']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.1 12h17.8M12 3.1v17.8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='pane-tab-close'] svg[data-icon-set='pixel'][data-pixel-icon='close']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4.5 4.5 15 15M19.5 4.5l-15 15'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='review-pane'] [data-slot='pane-section-header'] svg[data-icon-set='pixel'][data-pixel-icon='close']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4.5 4.5 15 15M19.5 4.5l-15 15'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='review-diff']>:first-child svg[data-icon-set='pixel'][data-pixel-icon='close']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4.5 4.5 15 15M19.5 4.5l-15 15'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='preview-browser-bar'] svg[data-icon-set='pixel'][data-pixel-icon='close']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4.5 4.5 15 15M19.5 4.5l-15 15'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .group\\/rail svg[data-icon-set='pixel'][data-pixel-icon='close']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4.5 4.5 15 15M19.5 4.5l-15 15'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='review-pane'] [data-slot='pane-section-header'] svg[data-icon-set='pixel'][data-pixel-icon='plus']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.1 12h17.8M12 3.1v17.8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .group\\/rail svg[data-icon-set='pixel'][data-pixel-icon='plus']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.1 12h17.8M12 3.1v17.8'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .portal-composer-mic svg[data-icon-set='pixel'][data-pixel-icon='mic']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='7.1' y='.9' width='9.8' height='14.1' rx='4.9'/%3E%3Cpath d='M2.4 10.4a9.6 10.1 0 0 0 19.2 0M12 20.5v2.6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .portal-composer-voice-toggle svg[data-icon-set='pixel'][data-pixel-icon='chevron-down']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='4.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6.4 9.2 5.6 5.6 5.6-5.6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='aui_turn-work-summary'] svg[data-icon-set='pixel'][data-pixel-icon='chevron-right']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m9 18 6-6-6-6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .portal-composer-send svg[data-icon-set='pixel'][data-pixel-icon='arrow-up']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12 7-7 7 7'/%3E%3Cpath d='M12 19V5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .library-section .portal-section-trailing svg[data-icon-set='pixel'][data-pixel-icon='chevron-right']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 12h16M14 6l6 6-6 6'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .portal-chat-view svg[data-icon-set='pixel'][data-pixel-icon='chevron-down']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='1'/%3E%3Ccircle cx='19' cy='12' r='1'/%3E%3Ccircle cx='5' cy='12' r='1'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='portal-simple-chats-toggle'] svg[data-icon-set='pixel'][data-pixel-icon='arrow-bar-left']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='M9 3v18'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='portal-simple-chats-toggle'] svg[data-icon-set='pixel'][data-pixel-icon='arrow-bar-right']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='M9 3v18'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='portal-chats-toggle'] svg[data-icon-set='pixel'][data-pixel-icon='arrow-bar-left']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='M9 3v18'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='portal-chats-toggle'] svg[data-icon-set='pixel'][data-pixel-icon='arrow-bar-right']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='M9 3v18'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='aui_msg-footer'] svg[data-icon-set='pixel'][data-pixel-icon='smile']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 10V9'/%3E%3Cpath d='M16.472 15a6 6 0 0 1-8.943 0'/%3E%3Cpath d='M9 10V9'/%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='aui_msg-footer'] svg[data-icon-set='pixel'][data-pixel-icon='git-branch']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 6a9 9 0 0 0-9 9V3'/%3E%3Ccircle cx='18' cy='6' r='3'/%3E%3Ccircle cx='6' cy='18' r='3'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='aui_msg-footer'] svg[data-icon-set='pixel'][data-pixel-icon='copy']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='14' height='14' x='8' y='8' rx='2' ry='2'/%3E%3Cpath d='M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='aui_msg-footer'] svg[data-icon-set='pixel'][data-pixel-icon='audio-waveform']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='aui_msg-footer'] svg[data-icon-set='pixel'][data-pixel-icon='volume-x']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z'/%3E%3Cpath d='m16.5 14.5 5-5'/%3E%3Cpath d='m16.5 9.5 5 5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='aui_msg-footer'] svg[data-icon-set='pixel'][data-pixel-icon='refresh']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8'/%3E%3Cpath d='M21 3v5h-5'/%3E%3Cpath d='M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16'/%3E%3Cpath d='M8 16H3v5'/%3E%3C/svg%3E")}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .portal-new-session svg[data-icon-set='pixel'][data-pixel-icon='message']{--hermui-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14'/%3E%3Cpath d='M12 5v14'/%3E%3C/svg%3E")}
/* Line icons from outside the pixel set. */
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-command{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-egg{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-snowflake{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m10 20-1.25-2.5L6 18'/%3E%3Cpath d='M10 4 8.75 6.5 6 6'/%3E%3Cpath d='m14 20 1.25-2.5L18 18'/%3E%3Cpath d='m14 4 1.25 2.5L18 6'/%3E%3Cpath d='m17 21-3-6h-4'/%3E%3Cpath d='m17 3-3 6 1.5 3'/%3E%3Cpath d='M2 12h6.5L10 9'/%3E%3Cpath d='m20 10-1.5 2 1.5 2'/%3E%3Cpath d='M22 12h-6.5L14 15'/%3E%3Cpath d='m4 10 1.5 2L4 14'/%3E%3Cpath d='m7 21 3-6-1.5-3'/%3E%3Cpath d='m7 3 3 6h4'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m10 20-1.25-2.5L6 18'/%3E%3Cpath d='M10 4 8.75 6.5 6 6'/%3E%3Cpath d='m14 20 1.25-2.5L18 18'/%3E%3Cpath d='m14 4 1.25 2.5L18 6'/%3E%3Cpath d='m17 21-3-6h-4'/%3E%3Cpath d='m17 3-3 6 1.5 3'/%3E%3Cpath d='M2 12h6.5L10 9'/%3E%3Cpath d='m20 10-1.5 2 1.5 2'/%3E%3Cpath d='M22 12h-6.5L14 15'/%3E%3Cpath d='m4 10 1.5 2L4 14'/%3E%3Cpath d='m7 21 3-6-1.5-3'/%3E%3Cpath d='m7 3 3 6h4'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-shield-off{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m2 2 20 20'/%3E%3Cpath d='M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71'/%3E%3Cpath d='M9.309 3.652A12.3 12.3 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a10 10 0 0 1-.08 1.264'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m2 2 20 20'/%3E%3Cpath d='M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71'/%3E%3Cpath d='M9.309 3.652A12.3 12.3 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a10 10 0 0 1-.08 1.264'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-git-branch{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 6a9 9 0 0 0-9 9V3'/%3E%3Ccircle cx='18' cy='6' r='3'/%3E%3Ccircle cx='6' cy='18' r='3'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 6a9 9 0 0 0-9 9V3'/%3E%3Ccircle cx='18' cy='6' r='3'/%3E%3Ccircle cx='6' cy='18' r='3'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-git-merge{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='18' cy='18' r='3'/%3E%3Ccircle cx='6' cy='6' r='3'/%3E%3Cpath d='M6 21V9a9 9 0 0 0 9 9'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='18' cy='18' r='3'/%3E%3Ccircle cx='6' cy='6' r='3'/%3E%3Cpath d='M6 21V9a9 9 0 0 0 9 9'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-git-pull-request{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='18' cy='18' r='3'/%3E%3Ccircle cx='6' cy='6' r='3'/%3E%3Cpath d='M13 6h3a2 2 0 0 1 2 2v7'/%3E%3Cline x1='6' x2='6' y1='9' y2='21'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='18' cy='18' r='3'/%3E%3Ccircle cx='6' cy='6' r='3'/%3E%3Cpath d='M13 6h3a2 2 0 0 1 2 2v7'/%3E%3Cline x1='6' x2='6' y1='9' y2='21'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-git-pull-request-closed{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m15.5 3.5 5 5'/%3E%3Cpath d='m15.5 8.5 5-5'/%3E%3Cpath d='M18 11.62V15'/%3E%3Cpath d='M6 9v12'/%3E%3Ccircle cx='18' cy='18' r='3'/%3E%3Ccircle cx='6' cy='6' r='3'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m15.5 3.5 5 5'/%3E%3Cpath d='m15.5 8.5 5-5'/%3E%3Cpath d='M18 11.62V15'/%3E%3Cpath d='M6 9v12'/%3E%3Ccircle cx='18' cy='18' r='3'/%3E%3Ccircle cx='6' cy='6' r='3'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-git-pull-request-draft{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='18' cy='18' r='3'/%3E%3Ccircle cx='6' cy='6' r='3'/%3E%3Cpath d='M18 6V5'/%3E%3Cpath d='M18 11v-1'/%3E%3Cline x1='6' x2='6' y1='9' y2='21'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='18' cy='18' r='3'/%3E%3Ccircle cx='6' cy='6' r='3'/%3E%3Cpath d='M18 6V5'/%3E%3Cpath d='M18 11v-1'/%3E%3Cline x1='6' x2='6' y1='9' y2='21'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-lock{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='11' x='3' y='11' rx='2' ry='2'/%3E%3Cpath d='M7 11V7a5 5 0 0 1 10 0v4'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='11' x='3' y='11' rx='2' ry='2'/%3E%3Cpath d='M7 11V7a5 5 0 0 1 10 0v4'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-user{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2'/%3E%3Ccircle cx='12' cy='7' r='4'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2'/%3E%3Ccircle cx='12' cy='7' r='4'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-circle{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-circle-check{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='m16 9-5.5 5.5L8 12'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='m16 9-5.5 5.5L8 12'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-circle-x{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='m15 9-6 6'/%3E%3Cpath d='m9 9 6 6'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='m15 9-6 6'/%3E%3Cpath d='m9 9 6 6'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-circle-dashed{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10.1 2.182a10 10 0 0 1 3.8 0'/%3E%3Cpath d='M13.9 21.818a10 10 0 0 1-3.8 0'/%3E%3Cpath d='M17.609 3.721a10 10 0 0 1 2.69 2.7'/%3E%3Cpath d='M2.182 13.9a10 10 0 0 1 0-3.8'/%3E%3Cpath d='M20.279 17.609a10 10 0 0 1-2.7 2.69'/%3E%3Cpath d='M21.818 10.1a10 10 0 0 1 0 3.8'/%3E%3Cpath d='M3.721 6.391a10 10 0 0 1 2.7-2.69'/%3E%3Cpath d='M6.391 20.279a10 10 0 0 1-2.69-2.7'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10.1 2.182a10 10 0 0 1 3.8 0'/%3E%3Cpath d='M13.9 21.818a10 10 0 0 1-3.8 0'/%3E%3Cpath d='M17.609 3.721a10 10 0 0 1 2.69 2.7'/%3E%3Cpath d='M2.182 13.9a10 10 0 0 1 0-3.8'/%3E%3Cpath d='M20.279 17.609a10 10 0 0 1-2.7 2.69'/%3E%3Cpath d='M21.818 10.1a10 10 0 0 1 0 3.8'/%3E%3Cpath d='M3.721 6.391a10 10 0 0 1 2.7-2.69'/%3E%3Cpath d='M6.391 20.279a10 10 0 0 1-2.69-2.7'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-circle-dot{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='1'/%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='1'/%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-progress{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='M17 12h.01'/%3E%3Cpath d='M12 12h.01'/%3E%3Cpath d='M7 12h.01'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='M17 12h.01'/%3E%3Cpath d='M12 12h.01'/%3E%3Cpath d='M7 12h.01'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-alert-square-rounded{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cline x1='12' x2='12' y1='8' y2='12'/%3E%3Cline x1='12' x2='12.01' y1='16' y2='16'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cline x1='12' x2='12' y1='8' y2='12'/%3E%3Cline x1='12' x2='12.01' y1='16' y2='16'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-antenna-bars-3{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2 20h.01'/%3E%3Cpath d='M7 20v-4'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2 20h.01'/%3E%3Cpath d='M7 20v-4'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-antenna-bars-4{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2 20h.01'/%3E%3Cpath d='M7 20v-4'/%3E%3Cpath d='M12 20v-8'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2 20h.01'/%3E%3Cpath d='M7 20v-4'/%3E%3Cpath d='M12 20v-8'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.tabler-icon-antenna-bars-5{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2 20h.01'/%3E%3Cpath d='M7 20v-4'/%3E%3Cpath d='M12 20v-8'/%3E%3Cpath d='M17 20V8'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2 20h.01'/%3E%3Cpath d='M7 20v-4'/%3E%3Cpath d='M12 20v-8'/%3E%3Cpath d='M17 20V8'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg:has(>path[d='M4 10l4-4 4 4']){background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m18 15-6-6-6 6'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m18 15-6-6-6 6'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg:has(>path[d='M4 6l4 4 4-4']){background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg:has(>path[d='M1 1l10 10M11 1L1 11']){background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M18 6 6 18'/%3E%3Cpath d='m6 6 12 12'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M18 6 6 18'/%3E%3Cpath d='m6 6 12 12'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal'][data-hermes-theme^='hermui-flint'] svg.aui-error-card-icon{background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3'/%3E%3Cpath d='M12 9v4'/%3E%3Cpath d='M12 17h.01'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3'/%3E%3Cpath d='M12 9v4'/%3E%3Cpath d='M12 17h.01'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) :is(svg.tabler-icon-command,svg.tabler-icon-egg,svg.tabler-icon-snowflake,svg.tabler-icon-shield-off,svg.tabler-icon-git-branch,svg.tabler-icon-git-merge,svg.tabler-icon-git-pull-request,svg.tabler-icon-git-pull-request-closed,svg.tabler-icon-git-pull-request-draft,svg.tabler-icon-lock,svg.tabler-icon-user,svg.tabler-icon-circle,svg.tabler-icon-circle-check,svg.tabler-icon-circle-x,svg.tabler-icon-circle-dashed,svg.tabler-icon-circle-dot,svg.tabler-icon-progress,svg.tabler-icon-alert-square-rounded,svg.tabler-icon-antenna-bars-3,svg.tabler-icon-antenna-bars-4,svg.tabler-icon-antenna-bars-5,svg:has(>path[d='M4 10l4-4 4 4']),svg:has(>path[d='M4 6l4 4 4-4']),svg:has(>path[d='M1 1l10 10M11 1L1 11']),svg.aui-error-card-icon)>*{visibility:hidden}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) :is(svg:has(>path[d='M4 10l4-4 4 4']),svg:has(>path[d='M4 6l4 4 4-4']),svg:has(>path[d='M1 1l10 10M11 1L1 11'])){width:1rem;height:1rem}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) i.codicon-arrow-up-right::before{content:"";display:block;width:1em;height:1em;background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M7 7h10v10'/%3E%3Cpath d='M7 17 17 7'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M7 7h10v10'/%3E%3Cpath d='M7 17 17 7'/%3E%3C/svg%3E") center/100% 100% no-repeat}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) i.codicon-italic::before{content:"";display:block;width:1em;height:1em;background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='19' x2='10' y1='4' y2='4'/%3E%3Cline x1='14' x2='5' y1='20' y2='20'/%3E%3Cline x1='15' x2='9' y1='4' y2='20'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='19' x2='10' y1='4' y2='4'/%3E%3Cline x1='14' x2='5' y1='20' y2='20'/%3E%3Cline x1='15' x2='9' y1='4' y2='20'/%3E%3C/svg%3E") center/100% 100% no-repeat}
/* Masked spans rather than icons: the Agents robot, and the toggle ending the status bar. */
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) .portal-rail-robot{-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 8V4H8'/%3E%3Crect width='16' height='12' x='4' y='8' rx='2'/%3E%3Cpath d='M2 14h2'/%3E%3Cpath d='M20 14h2'/%3E%3Cpath d='M15 13v2'/%3E%3Cpath d='M9 13v2'/%3E%3C/svg%3E") center/100% 100% no-repeat !important;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 8V4H8'/%3E%3Crect width='16' height='12' x='4' y='8' rx='2'/%3E%3Cpath d='M2 14h2'/%3E%3Cpath d='M20 14h2'/%3E%3Cpath d='M15 13v2'/%3E%3Cpath d='M9 13v2'/%3E%3C/svg%3E") center/100% 100% no-repeat !important}
:root[data-shell='portal']:where([data-hermes-theme^='hermui-flint']) [data-slot='portal-status-bar'] [data-slot='portal-status-bar-toggle']>span{-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='M3 15h18'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'/%3E%3Cpath d='M3 15h18'/%3E%3C/svg%3E") center/100% 100% no-repeat}
`
