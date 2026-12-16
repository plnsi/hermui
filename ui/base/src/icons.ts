// Which Lucide glyph stands in for each icon Hermes draws, for every UI. Data only; the build turns it
// into CSS (tools/lib/glyphs.ts). A UI's own src/icons.ts exports only the tables it changes.
//
// In CHAT, a body is SVG markup, the name of another Lucide icon, or null for the icon's own MAP glyph.
import type { Chat, Nav, Raw } from '../../../tools/lib/glyphs.ts'

// Stroke width, in Lucide's 24px grid.
export const STROKE = '1.75'

// pixel name -> lucide name (same-name icons are filled in automatically)
export const MAP: Record<string, string> = {
  'algorithm': 'workflow', 'app-windows': 'app-window', 'arrow-bar-down': 'arrow-down-to-line',
  'arrow-bar-left': 'arrow-left-to-line', 'arrow-bar-right': 'arrow-right-to-line',
  'arrow-bar-up': 'arrow-up-to-line', 'arrow-right-box': 'square-arrow-right',
  'arrow-up-box': 'square-arrow-up', 'arrows-horizontal': 'file-diff', 'article': 'newspaper',
  'attachment': 'paperclip', 'bookmark-filled': 'bookmark', 'bulletlist': 'list', 'cancel': 'ban',
  'check-double': 'check-check', 'checkbox-on': 'square-check', 'circle-info': 'info',
  'circle-question': 'circle-help', 'circle-square': 'circle-stop', 'close': 'x',
  'cloud-server': 'server', 'collapse': 'chevrons-down-up', 'colors-swatch': 'palette',
  'comment': 'message-circle', 'comment-text': 'message-square-text', 'date-time': 'calendar-clock',
  'debug': 'bug-play', 'fire': 'flame', 'gear': 'settings', 'grid-2x2-2': 'layout-grid',
  'headphone': 'headphones', 'icon-category': 'shapes', 'invert': 'contrast',
  'letter-a-circle': 'type', 'list-box': 'list', 'login': 'log-in', 'message': 'message-circle',
  // New group chat: the pixel set's bubble-plus is Lucide's messages-square (a conversation
  // between several people); Lucide has no group-plus glyph of its own.
  'message-plus': 'messages-square', 'message-text': 'message-square-text',
  'minus-box': 'square-minus', 'modem': 'router', 'note': 'sticky-note', 'plus-box': 'square-plus',
  'refresh': 'refresh-cw', 'robot': 'bot', 'script': 'scroll-text', 'section-copy': 'copy',
  'settings-cog': 'settings', 'sidebar-right': 'panel-right', 'sort-horizontal': 'arrow-left-right',
  'square-alert': 'triangle-alert', 'square-cursor': 'square-mouse-pointer', 'star-filled': 'star',
  'stop': 'square', 'stop-solid': 'square', 'text-colums': 'columns-2', 'tools': 'wrench',
  'warning-diamond': 'octagon-alert', 'window-frame': 'app-window-mac', 'zap-filled': 'zap',
  'more-horizontal': 'ellipsis', 'more-vertical': 'ellipsis-vertical', 'loader': 'loader-circle',
  'pen-square': 'square-pen', 'git-commit': 'git-commit-horizontal', 'dock': 'panel-left',
  'filter': 'list-filter', 'layout': 'layout-panel-left', 'computer': 'monitor', 'settings-2': 'settings-2',
}
// The ⋯ dots are rings narrower than their stroke, which leaves a pinhole unless filled.
export const FILLED = new Set(['bookmark-filled', 'star-filled', 'zap-filled', 'stop-solid', 'more-horizontal', 'more-vertical'])

// [ancestor, icon suffix, lucide name]: nav destinations whose stock glyph says little about where
// they lead. Scoped to the nav, so the same pixel icon keeps its MAP glyph elsewhere.
export const NAV: Nav[] = [
  // Left rail. Hermes Market is the one rail button without a data-nav-spot.
  ["[data-nav-spot='capabilities']", '.codicon-symbol-misc', 'plug'], // Connections
  ['.portal-nav-row:not([data-nav-spot])', '.codicon-plug', 'store'], // Hermes Market
  ["[data-nav-spot='artifacts']", '.codicon-files', 'library'], // Library
  ["[data-nav-spot='plugin']", '.codicon-project', 'square-kanban'], // Kanban
  ["[data-nav-spot='plugin']", '.codicon-plug', 'blocks'], // plugin pages that name no icon
  // The welcome screen lists the rail's places with the rail's glyphs.
  ['', '.discovery-welcome-glyph.codicon-symbol-misc', 'plug'],
  ['.new-session-option-tile', '.codicon-circle-outline', 'plus'], // Start blank chat, as New chat
  // Settings sidebar, then the same destinations on the Settings home page.
  ["[data-tour='nav-billing']", '', 'credit-card'],
  ["[data-tour='nav-usage']", '', 'chart-column'],
  ["[data-tour='nav-system']", '', 'activity'],
  ['.settings-home-row', ".settings-home-row-icon[data-pixel-icon='users']", 'credit-card'],
  ['.settings-home-row', ".settings-home-row-icon[data-pixel-icon='coins']", 'chart-column'],
  ['.settings-home-row', ".settings-home-row-icon[data-pixel-icon='chart-line']", 'activity'],
]

// Chats header icons, ~1.3px strokes at 16px, and filter lines
// 14, 10 and 6px wide, evenly spaced (Lucide's list-filter sits a little tighter).
export const HEAD_STROKE = '2'
export const HEAD: Record<string, string | null> = {
  'filter': "<path d='M2.5 4.2h19M5.5 12h13M8.5 19.8h7'/>", 'search': null, 'check-double': null,
}

const PLUS = "<path d='M3.1 12h17.8M12 3.1v17.8'/>"
const PANEL_RIGHT = "<rect x='.9' y='2.4' width='22.2' height='19.2' rx='3.5'/><path d='M17.8 8.6v6.8'/>"

// [ancestor, pixel icon, stroke, body]: chat glyphs drawn to custom shapes, where Lucide's
// own proportions are off. Scoped, so the same pixel icon keeps its MAP glyph elsewhere.
export const CHAT: Chat[] = [
  ['.portal-simple-panel-toggle', 'sidebar-right', '1.75', PANEL_RIGHT], // 16x14 frame, short bar inside right
  ["[data-slot='portal-side-panel-toggle']", 'sidebar-right', '1.75', PANEL_RIGHT], // the same in Advanced mode
  ["[data-slot='portal-panel-new-tab']", 'plus', '1.75', PLUS], // 13x13
  ["[data-slot='portal-panel-add-tool']", 'plus', '1.75', PLUS],
  // Tabs and the side panel's toolbars: the × and + fill their 16px box like the header's +.
  ...[
    "[data-slot='pane-tab-close']", "[data-slot='review-pane'] [data-slot='pane-section-header']",
    "[data-slot='review-diff']>:first-child", "[data-slot='preview-browser-bar']", '.group\\/rail',
  ].map((within): Chat => [within, 'close', '1.75', "<path d='m4.5 4.5 15 15M19.5 4.5l-15 15'/>"]),
  ...["[data-slot='review-pane'] [data-slot='pane-section-header']", '.group\\/rail'].map(
    (within): Chat => [within, 'plus', '1.75', PLUS],
  ),
  ['.portal-composer-mic', 'mic', '1.8', // 14x16, wider than Lucide's
    "<rect x='7.1' y='.9' width='9.8' height='14.1' rx='4.9'/><path d='M2.4 10.4a9.6 10.1 0 0 0 19.2 0M12 20.5v2.6'/>"],
  ['.portal-composer-voice-toggle', 'chevron-down', '4.5', "<path d='m6.4 9.2 5.6 5.6 5.6-5.6'/>"], // drawn at 8px
  ["[data-slot='aui_turn-work-summary']", 'chevron-right', '3', null], // drawn at 12px
  ['.portal-composer-send', 'arrow-up', '1.8', // return arrow, 14x12
    "<path d='M21.1 3.9v6.5a3.5 3.5 0 0 1-3.5 3.5H2.9M8.9 7.9l-6 6 6 6'/>"],
  ['.library-section .portal-section-trailing', 'chevron-right', '1.75', // View all, as Connections' See all
    "<path d='M4 12h16M14 6l6 6-6 6'/>"],
  // Advanced mode's header: the View menu is a ⋯ like the side panel's, not a chevron.
  ['.portal-chat-view', 'chevron-down', STROKE, 'ellipsis'],
  // Show/hide chats, in Simple mode's bar and Advanced mode's.
  ...['portal-simple-chats-toggle', 'portal-chats-toggle'].flatMap((slot) =>
    ['arrow-bar-left', 'arrow-bar-right'].map((px): Chat => [`[data-slot='${slot}']`, px, STROKE, 'panel-left']),
  ),
  // Reply actions: strokes a little heavier than STROKE at 14px.
  ...['smile', 'git-branch', 'copy', 'audio-waveform', 'volume-x', 'refresh'].map(
    (px): Chat => ["[data-slot='aui_msg-footer']", px, '2.3', null],
  ),
]

// [svg selector, lucide name]: line icons Hermes draws from elsewhere (Tabler, or its own paths).
export const RAW: Raw[] = [
  ...Object.entries({
    'command': 'command', 'egg': 'egg', 'snowflake': 'snowflake', 'shield-off': 'shield-off',
    // Pull request and Linear issue links.
    'git-branch': 'git-branch', 'git-merge': 'git-merge', 'git-pull-request': 'git-pull-request',
    'git-pull-request-closed': 'git-pull-request-closed', 'git-pull-request-draft': 'git-pull-request-draft',
    'lock': 'lock', 'user': 'user', 'circle': 'circle', 'circle-check': 'circle-check', 'circle-x': 'circle-x',
    'circle-dashed': 'circle-dashed', 'circle-dot': 'circle-dot', 'progress': 'circle-ellipsis',
    'alert-square-rounded': 'circle-alert', 'antenna-bars-3': 'signal-low', 'antenna-bars-4': 'signal-medium',
    'antenna-bars-5': 'signal-high',
  }).map(([tabler, lucide]): Raw => [`svg.tabler-icon-${tabler}`, lucide]),
  // Find in page, then a failed reply's card.
  ["svg:has(>path[d='M4 10l4-4 4 4'])", 'chevron-up'],
  ["svg:has(>path[d='M4 6l4 4 4-4'])", 'chevron-down'],
  ["svg:has(>path[d='M1 1l10 10M11 1L1 11'])", 'x'],
  ['svg.aui-error-card-icon', 'triangle-alert'],
]
// Codicons with no pixel twin, which fall back to the icon font (brand marks stay).
export const FONT: Record<string, string> = { 'arrow-up-right': 'arrow-up-right', 'italic': 'italic' }

// Lucide has no brand marks. From Simple Icons (CC0), on a 24px grid.
export const GITHUB = 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'
