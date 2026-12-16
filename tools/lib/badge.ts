// A look's icon: a circle split in two colours, turned to an angle, from `badge` and `badge-angle` in the
// `plugin:` section of its theme.yaml. The build writes it to docs/assets/looks/<folder>.svg, where the
// website and the root README use it, and the same split across a 2:1 banner to
// docs/assets/looks/<folder>-banner.png, the `image:` of the UI's Hermes plugin catalog entry (catalog
// clients show PNG from GitHub hosts, not SVG).
import { basename } from 'node:path'
import { deflateSync } from 'node:zlib'
import { fail } from './project.ts'
import type { Theme } from './theme.ts'

/** The two colours, first on top, and the angle the split turns, in degrees. */
function split(theme: Theme, ui: string): { colors: [string, string]; angle: number } {
  const plugin = (theme.plugin ?? {}) as Record<string, unknown>
  const colors = plugin.badge
  if (!Array.isArray(colors) || colors.length !== 2) fail(`ui/${basename(ui)}/src/theme.yaml: \`plugin:\` needs badge: ["#top", "#bottom"]`)
  return { colors: colors as [string, string], angle: Number(plugin['badge-angle'] ?? 0) }
}

export function svg(theme: Theme, ui: string): string {
  const { colors, angle } = split(theme, ui)
  // A faint rim in a mid grey, so a near-black or near-white half still shows on either background.
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
<clipPath id="c"><circle cx="12" cy="12" r="12"/></clipPath>
<g clip-path="url(#c)"><g transform="rotate(${angle} 12 12)"><rect x="-6" y="-6" width="36" height="18" fill="${colors[0]}"/><rect x="-6" y="12" width="36" height="18" fill="${colors[1]}"/></g></g>
<circle cx="12" cy="12" r="11.6" fill="none" stroke="#808080" stroke-opacity="0.35" stroke-width="0.8"/>
</svg>
`
}

/** The catalog banner: 1200×600, the split through its centre, antialiased along the seam. */
export function bannerPng(theme: Theme, ui: string, width = 1200, height = 600): Buffer {
  const { colors, angle } = split(theme, ui)
  const [top, bottom] = colors.map((c) => rgb(c, ui))
  const rad = (angle * Math.PI) / 180
  const sin = Math.sin(rad), cos = Math.cos(rad)
  // One filter byte (0, none) before each row of RGB.
  const raw = Buffer.alloc(height * (1 + width * 3))
  for (let y = 0; y < height; y++) {
    const row = y * (1 + width * 3)
    for (let x = 0; x < width; x++) {
      // The pixel centre turned back by the angle, as SVG's rotate() turns the icon: above the seam is the first colour.
      const dx = x + 0.5 - width / 2, dy = y + 0.5 - height / 2
      const across = -dx * sin + dy * cos
      const share = Math.min(1, Math.max(0, 0.5 - across))
      for (let i = 0; i < 3; i++) raw[row + 1 + x * 3 + i] = Math.round(top![i]! * share + bottom![i]! * (1 - share))
    }
  }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(width, 0)
  header.writeUInt32BE(height, 4)
  header.set([8, 2, 0, 0, 0], 8) // 8-bit RGB, no interlace
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
  ])
}

function rgb(hex: string, ui: string): [number, number, number] {
  const m = /^#([0-9a-f]{6})$/i.exec(hex)
  if (!m) fail(`ui/${basename(ui)}/src/theme.yaml: badge colours must be #rrggbb, not ${hex}`)
  const n = parseInt(m![1]!, 16)
  return [n >> 16, (n >> 8) & 255, n & 255]
}

const CRC = Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1
  return n >>> 0
})

function chunk(type: string, data: Buffer): Buffer {
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  let crc = 0xffffffff
  for (const byte of body) crc = CRC[(crc ^ byte) & 255]! ^ (crc >>> 8)
  const out = Buffer.alloc(body.length + 8)
  out.writeUInt32BE(data.length, 0)
  body.copy(out, 4)
  out.writeUInt32BE((crc ^ 0xffffffff) >>> 0, body.length + 4)
  return out
}
