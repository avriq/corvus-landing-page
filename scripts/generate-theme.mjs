#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const scriptDir = dirname(fileURLToPath(import.meta.url))
const rootDir = resolve(scriptDir, '..')
const themesPath = join(rootDir, 'app/assets/css/themes.css')

function fail(message) {
  console.error(`Error: ${message}`)
  process.exit(1)
}

function parseArgs(argv) {
  const args = {}
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i]
    if (!token.startsWith('--')) fail(`Unexpected argument: ${token}`)
    const key = token.slice(2)
    if (key === 'print' || key === 'help') {
      args[key] = true
      continue
    }
    const value = argv[i + 1]
    if (!value || value.startsWith('--')) fail(`Missing value for ${token}`)
    args[key] = value
    i += 1
  }
  return args
}

function usage() {
  console.log(`Usage:
  node scripts/generate-theme.mjs --name <key> --primary <hex> --secondary <hex> --tertiary <hex> [options]

Options:
  --name       Theme key (lowercase kebab-case, e.g. my-brand)
  --primary    Main brand/CTA color (becomes --accent-*)
  --secondary  Dark anchor color (derives --ink-* dark surfaces)
  --tertiary   Light surface color (derives --paper-* surfaces)
  --success    Optional success color (defaults to a matching green)
  --print      Print the generated CSS block without editing themes.css
  --help       Show this help

Examples:
  node scripts/generate-theme.mjs --name my-brand --primary "#0e9f8e" --secondary "#0b252b" --tertiary "#f4faf9"
  node scripts/generate-theme.mjs --name my-brand --primary "#c9a227" --secondary "#0b1a30" --tertiary "#f4f6f9" --print

The script derives the full token scale: accent-500/600/700/glow/soft/soft-text/contrast,
ink-950..500, line-dark, neutral-600..100, paper-100/50, and success.`)
}

function normalizeHex(value) {
  const raw = value.trim().replace(/^#/, '')
  if (!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(raw)) {
    fail(`Invalid hex color: ${value}`)
  }
  if (raw.length === 3) {
    return `#${raw
      .split('')
      .map((char) => char + char)
      .join('')
      .toLowerCase()}`
  }
  return `#${raw.toLowerCase()}`
}

function hexToRgb(hex) {
  const raw = normalizeHex(hex).slice(1)
  return {
    r: parseInt(raw.slice(0, 2), 16) / 255,
    g: parseInt(raw.slice(2, 4), 16) / 255,
    b: parseInt(raw.slice(4, 6), 16) / 255
  }
}

function srgbToLinear(channel) {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
}

function linearToSrgb(channel) {
  const clamped = Math.min(1, Math.max(0, channel))
  return clamped <= 0.0031308
    ? clamped * 12.92
    : 1.055 * clamped ** (1 / 2.4) - 0.055
}

function rgbToOklch({ r, g, b }) {
  const lr = srgbToLinear(r)
  const lg = srgbToLinear(g)
  const lb = srgbToLinear(b)

  const l = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb
  const m = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb
  const s = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb

  const l_ = Math.cbrt(l)
  const m_ = Math.cbrt(m)
  const s_ = Math.cbrt(s)

  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_
  const b_ = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_

  const C = Math.sqrt(a * a + b_ * b_)
  let H = (Math.atan2(b_, a) * 180) / Math.PI
  if (H < 0) H += 360

  return { L, C, H }
}

function oklchToHex({ L, C, H }) {
  const hRad = (H * Math.PI) / 180
  const a = C * Math.cos(hRad)
  const b = C * Math.sin(hRad)

  const l_ = L + 0.3963377774 * a + 0.2158037573 * b
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b
  const s_ = L - 0.0894841775 * a - 1.291485548 * b

  const l = l_ ** 3
  const m = m_ ** 3
  const s = s_ ** 3

  const r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
  const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
  const b_ = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s

  const toHex = (channel) =>
    Math.round(linearToSrgb(channel) * 255)
      .toString(16)
      .padStart(2, '0')

  return `#${toHex(r)}${toHex(g)}${toHex(b_)}`
}

function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex)
  return (
    0.2126 * srgbToLinear(r) +
    0.7152 * srgbToLinear(g) +
    0.0722 * srgbToLinear(b)
  )
}

function contrastRatio(a, b) {
  const la = relativeLuminance(a)
  const lb = relativeLuminance(b)
  const lighter = Math.max(la, lb)
  const darker = Math.min(la, lb)
  return (lighter + 0.05) / (darker + 0.05)
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function pickContrast(background, options, fallback) {
  return options
    .map((color) => ({ color, ratio: contrastRatio(color, background) }))
    .sort((a, b) => b.ratio - a.ratio)[0]?.color ?? fallback
}

function deriveTheme({ primary, secondary, tertiary, success }) {
  const p = rgbToOklch(hexToRgb(primary))
  const s = rgbToOklch(hexToRgb(secondary))
  const t = rgbToOklch(hexToRgb(tertiary))

  const accent500 = normalizeHex(primary)
  const accent = {
    500: accent500,
    600: oklchToHex({ L: p.L - 0.07, C: Math.min(p.C * 1.04, p.C), H: p.H }),
    700: oklchToHex({ L: p.L - 0.14, C: Math.min(p.C * 0.98, p.C), H: p.H }),
    glow: oklchToHex({ L: Math.min(0.93, p.L + 0.1), C: p.C, H: p.H })
  }
  const accentContrast = pickContrast(
    accent500,
    ['#111111', '#ffffff', '#1a0a05'],
    '#ffffff'
  )
  const accentSoft = oklchToHex({
    L: 0.955,
    C: Math.min(p.C * 0.22, 0.035),
    H: p.H
  })
  const accentSoftText = oklchToHex({
    L: 0.86,
    C: Math.min(p.C * 0.55, 0.08),
    H: p.H
  })

  const inkH = s.C > 0.01 ? s.H : p.H
  const inkC =
    s.C > 0.01
      ? Math.min(s.C * 0.35, 0.04)
      : Math.min(p.C * 0.12, 0.02)
  const baseL = s.L <= 0.5 ? clamp(s.L, 0.2, 0.34) : 0.26
  const ink = {
    950: oklchToHex({ L: clamp(baseL - 0.1, 0.08, 0.4), C: inkC, H: inkH }),
    900: oklchToHex({ L: clamp(baseL - 0.06, 0.1, 0.42), C: inkC, H: inkH }),
    800: oklchToHex({ L: clamp(baseL - 0.03, 0.12, 0.44), C: inkC, H: inkH }),
    700: oklchToHex({ L: baseL, C: inkC, H: inkH }),
    600: oklchToHex({ L: clamp(baseL + 0.04, 0.16, 0.5), C: inkC, H: inkH }),
    500: oklchToHex({ L: clamp(baseL + 0.1, 0.22, 0.56), C: inkC, H: inkH })
  }
  const lineDark = oklchToHex({
    L: clamp(baseL + 0.13, 0.25, 0.6),
    C: inkC,
    H: inkH
  })

  const neutralC = s.C > 0.01 ? Math.min(s.C * 0.12, 0.012) : s.C
  const neutralH = s.C > 0.01 ? s.H : p.H
  const neutral = {
    600: oklchToHex({ L: 0.52, C: neutralC, H: neutralH }),
    500: oklchToHex({ L: 0.62, C: neutralC, H: neutralH }),
    400: oklchToHex({ L: 0.7, C: neutralC, H: neutralH }),
    300: oklchToHex({ L: 0.77, C: neutralC, H: neutralH }),
    200: oklchToHex({ L: 0.88, C: neutralC, H: neutralH }),
    100: oklchToHex({ L: 0.93, C: neutralC, H: neutralH })
  }

  const paperH = t.C > 0.01 ? t.H : p.H
  const paper100 =
    t.L >= 0.85
      ? oklchToHex({ L: clamp(t.L, 0.92, 0.97), C: Math.min(t.C, 0.03), H: t.H })
      : oklchToHex({ L: 0.965, C: Math.min(t.C * 0.25, 0.03), H: paperH })
  const paper50 =
    t.L >= 0.9
      ? oklchToHex({ L: clamp(t.L + 0.03, 0.97, 1), C: Math.min(t.C * 0.35, 0.01), H: t.H })
      : oklchToHex({ L: 0.992, C: Math.min(t.C * 0.08, 0.01), H: paperH })

  return {
    'ink-950': ink[950],
    'ink-900': ink[900],
    'ink-800': ink[800],
    'ink-700': ink[700],
    'ink-600': ink[600],
    'ink-500': ink[500],
    'line-dark': lineDark,
    'neutral-600': neutral[600],
    'neutral-500': neutral[500],
    'neutral-400': neutral[400],
    'neutral-300': neutral[300],
    'neutral-200': neutral[200],
    'neutral-100': neutral[100],
    'paper-100': paper100,
    'paper-50': paper50,
    'accent-500': accent[500],
    'accent-600': accent[600],
    'accent-700': accent[700],
    'accent-glow': accent.glow,
    'accent-soft': accentSoft,
    'accent-soft-text': accentSoftText,
    'accent-contrast': accentContrast,
    success: normalizeHex(success ?? '#3fb57d')
  }
}

function formatBlock(name, tokens) {
  const lines = Object.entries(tokens).map(([key, value]) => `  --${key}: ${value};`)
  return `:root[data-theme='${name}'] {\n${lines.join('\n')}\n}\n`
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

async function writeThemeBlock(name, block) {
  const current = await readFile(themesPath, 'utf8')
  const pattern = new RegExp(
    `:root\\[data-theme=['"]${escapeRegExp(name)}['"]\\]\\s*\\{[\\s\\S]*?\\}\\n?`,
    'm'
  )
  const next = pattern.test(current)
    ? current.replace(pattern, block)
    : `${current.trimEnd()}\n\n${block}`
  await writeFile(themesPath, next)
}

const args = parseArgs(process.argv.slice(2))

if (args.help) {
  usage()
  process.exit(0)
}

if (!args.name || !args.primary || !args.secondary || !args.tertiary) {
  usage()
  fail('--name, --primary, --secondary, and --tertiary are required')
}

if (!/^[a-z0-9][a-z0-9-]*$/.test(args.name)) {
  fail('--name must be lowercase kebab-case (letters, numbers, hyphens)')
}

const tokens = deriveTheme({
  primary: args.primary,
  secondary: args.secondary,
  tertiary: args.tertiary,
  success: args.success
})
const block = formatBlock(args.name, tokens)

if (args.print) {
  console.log(block)
} else {
  await writeThemeBlock(args.name, block)
  console.log(`Theme '${args.name}' written to app/assets/css/themes.css`)
  console.log(`Next: set app.head.htmlAttrs['data-theme'] = '${args.name}' in nuxt.config.ts`)
  console.log(`Contrast text on primary: ${tokens['accent-contrast']} (ratio ${contrastRatio(tokens['accent-500'], tokens['accent-contrast']).toFixed(2)}:1)`)
}
