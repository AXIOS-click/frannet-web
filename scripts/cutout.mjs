import { PNG } from 'pngjs'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const DIR = 'public/3d'
const FILES = ['router', 'globe', 'wifi', 'phone', 'ring', 'gauge', 'cube']

// A pixel counts as background if it is a light, near-neutral color
// (pure white or soft gray shadow). Colored (red) and dark (navy) survive.
// Only near-pure-white counts as background so we don't eat the objects'
// own light/gray faces (which sit around 220-245).
function isBg(r, g, b) {
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const neutral = max - min <= 8
  const light = min >= 246
  return neutral && light
}

function process(name) {
  const path = join(DIR, `${name}.png`)
  const png = PNG.sync.read(readFileSync(path))
  const { width: w, height: h, data } = png
  const n = w * h
  const bg = new Uint8Array(n) // 1 = background

  // Flood fill from every border pixel through connected background.
  const stack = []
  const pushIf = (x, y) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return
    const i = y * w + x
    if (bg[i]) return
    const o = i * 4
    if (isBg(data[o], data[o + 1], data[o + 2])) {
      bg[i] = 1
      stack.push(i)
    }
  }
  for (let x = 0; x < w; x++) {
    pushIf(x, 0)
    pushIf(x, h - 1)
  }
  for (let y = 0; y < h; y++) {
    pushIf(0, y)
    pushIf(w - 1, y)
  }
  while (stack.length) {
    const i = stack.pop()
    const x = i % w
    const y = (i / w) | 0
    pushIf(x + 1, y)
    pushIf(x - 1, y)
    pushIf(x, y + 1)
    pushIf(x, y - 1)
  }

  // Base alpha: background -> 0, foreground -> 255
  const alpha = new Uint8ClampedArray(n)
  for (let i = 0; i < n; i++) alpha[i] = bg[i] ? 0 : 255

  // Feather: 1px box blur of the alpha mask to soften the cutout edge.
  const out = new Uint8ClampedArray(n)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let sum = 0
      let count = 0
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx
          const ny = y + dy
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue
          sum += alpha[ny * w + nx]
          count++
        }
      }
      out[y * w + x] = sum / count
    }
  }

  for (let i = 0; i < n; i++) data[i * 4 + 3] = out[i]

  writeFileSync(path, PNG.sync.write(png))
  const kept = out.reduce((a, v) => a + (v > 10 ? 1 : 0), 0)
  console.log(`${name}: ${w}x${h}, opaque≈${((kept / n) * 100).toFixed(1)}%`)
}

for (const f of FILES) process(f)
console.log('done')
