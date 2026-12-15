// Convertit les photos .jpg en WebP : <nom>.webp (1600 px max) et <nom>-sm.webp (640 px max).
// Les .jpg d'origine ne sont jamais modifiés. Usage : npm run images (ajouter -- --force pour tout refaire).
import { existsSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = fileURLToPath(new URL('../public/assets/images/', import.meta.url))
const MAX_BYTES = 250 * 1024
const VARIANTS = [{ suffix: '', width: 1600 }, { suffix: '-sm', width: 640 }]
const force = process.argv.includes('--force')

const isFresh = (src, out) => existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs

async function encode(src, width) {
  // rotate() applique l'orientation EXIF. Si le fichier reste trop lourd : qualité, puis largeur.
  for (const w of [width, Math.round(width * 0.8), Math.round(width * 0.6)]) {
    for (const quality of [78, 70, 62]) {
      const buffer = await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality }).toBuffer()
      if (buffer.length <= MAX_BYTES) return buffer
    }
  }
  throw new Error(`${src} : impossible de passer sous 250 Ko`)
}

let before = 0
let after = 0
let written = 0
const files = readdirSync(ROOT, { recursive: true }).map(String).filter((f) => /\.jpg$/i.test(f)).sort()

for (const file of files) {
  const src = join(ROOT, file)
  before += statSync(src).size
  for (const { suffix, width } of VARIANTS) {
    const out = src.replace(/\.jpg$/i, `${suffix}.webp`)
    if (force || !isFresh(src, out)) {
      writeFileSync(out, await encode(src, width))
      written++
    }
    if (!suffix) after += statSync(out).size
  }
}

const mb = (n) => `${(n / 1024 / 1024).toFixed(1)} Mo`
console.log(`${files.length} photos, ${written} fichiers WebP écrits. JPG : ${mb(before)} ; WebP 1600 px : ${mb(after)}.`)
