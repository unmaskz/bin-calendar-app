// Draws the app icons as PNGs (iOS needs PNG, not SVG). No dependencies.
// Run: node scripts/make-icons.mjs
import { writeFileSync } from 'node:fs'
import { deflateSync } from 'node:zlib'

const BG = [15, 17, 16]
const BIN = [72, 168, 82]

// Shapes in a 100×100 design space. `pad` shrinks the art for maskable icons.
function inBin(x, y) {
  const lid = x >= 22 && x <= 78 && y >= 24 && y <= 32 && roundedOk(x, y, 22, 24, 78, 32, 3)
  const handle = x >= 42 && x <= 58 && y >= 19 && y <= 25
  const t = (y - 34) / (80 - 34)
  const half = 26 - t * 4
  const body = y >= 34 && y <= 80 && Math.abs(x - 50) <= half
  const wheel = (x - 33) ** 2 + (y - 82) ** 2 <= 16 || (x - 67) ** 2 + (y - 82) ** 2 <= 16
  return lid || handle || body || wheel
}

function inStripe(x, y) {
  return y >= 42 && y <= 72 && [40, 50, 60].some((cx) => Math.abs(x - cx) <= 1.6)
}

function roundedOk(x, y, x0, y0, x1, y1, r) {
  const cx = Math.min(Math.max(x, x0 + r), x1 - r)
  const cy = Math.min(Math.max(y, y0 + r), y1 - r)
  return (x - cx) ** 2 + (y - cy) ** 2 <= r * r
}

function render(size, { pad = 0 } = {}) {
  const SS = 4
  const px = Buffer.alloc(size * size * 4)
  for (let py = 0; py < size; py++) {
    for (let pxi = 0; pxi < size; pxi++) {
      let r = 0, g = 0, b = 0
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const u = ((pxi + (sx + 0.5) / SS) / size) * 100
          const v = ((py + (sy + 0.5) / SS) / size) * 100
          const x = 50 + (u - 50) / (1 - pad)
          const y = 50 + (v - 50) / (1 - pad)
          let c = BG
          if (inBin(x, y)) c = inStripe(x, y) ? [118, 196, 126] : BIN
          r += c[0]; g += c[1]; b += c[2]
        }
      }
      const i = (py * size + pxi) * 4
      const n = SS * SS
      px[i] = r / n; px[i + 1] = g / n; px[i + 2] = b / n; px[i + 3] = 255
    }
  }
  return png(size, px)
}

function png(size, rgba) {
  const raw = Buffer.alloc((size * 4 + 1) * size)
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0
    rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4)
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr.set([8, 6, 0, 0, 0], 8)
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

function crc32(buf) {
  let c = ~0
  for (const byte of buf) {
    c ^= byte
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1))
  }
  return ~c >>> 0
}

const out = new URL('../public/', import.meta.url)
writeFileSync(new URL('apple-touch-icon.png', out), render(180))
writeFileSync(new URL('pwa-192.png', out), render(192))
writeFileSync(new URL('pwa-512.png', out), render(512))
writeFileSync(new URL('pwa-maskable-512.png', out), render(512, { pad: 0.2 }))
console.log('icons written to public/')
