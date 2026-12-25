# Corvus — Nuxt Landing & Nebula Product Page

Konversi landing page dan halaman produk Nebula untuk **Corvus** dari desain Fraktal ke **Nuxt 4 + Vue 3 + TypeScript**, dibuat static-first, ringan, dan siap dihubungkan ke backend.

## Stack

- **Nuxt 4.7** (Vue 3.5, Vue Router 5, Nitro) — prerender untuk `/`, `/nebula`, `/privacy`, `/terms`
- **Native CSS + design tokens** dari `Systhems DS` — tanpa runtime CSS-in-JS dan tanpa framework animasi berat
- **Lucide Vue Next** — ikon di-import per kebutuhan dan di-tree-shake
- **Fontsource** — Inter 400/500/600 + Geist Mono 500, subset Latin, self-hosted
- **Server route** `POST /api/audit` — validasi payload + opsional webhook ke CRM/email

Tidak ada state library, UI kit runtime, atau smooth-scroll library. Interaksi kecil ditangani Vue langsung.

## Menjalankan

```bash
pnpm install
pnpm dev
```

Buka `http://localhost:3000`.

```bash
pnpm typecheck
pnpm build
pnpm preview
pnpm generate   # output statis murni di .output/public
```

## Struktur

```text
app/
  app.vue                     # shell: header, main, footer, audit dialog
  assets/css/main.css         # token + reset + grid/editorial helpers + reveal
  components/                 # komponen UI: tombol, kartu, FAQ, dialog, art SVG, NebulaConsole
  sections/                   # section landing + sections/nebula untuk halaman produk
  pages/index.vue             # komposisi landing
  pages/nebula.vue            # halaman produk Nebula by Corvus
  pages/privacy.vue           # halaman legal
  pages/terms.vue
  data/landing.ts             # seluruh konten landing (typed)
  data/nebula.ts              # konten halaman produk Nebula (typed)
  composables/useAudit.ts     # state dialog audit
  plugins/reveal.ts           # directive v-reveal (IntersectionObserver)
server/api/audit.post.ts      # endpoint form audit
```

## Design tokens

Token berasal dari koleksi `Systhems DS`: palette, semantic surface/text, spacing, radius, tipografi, layout, dan ukuran kontrol. Nilai warna/primitif ada di `:root` pada `app/assets/css/main.css`; komponen memakai variabel seperti `var(--ink-900)`, `var(--accent-500)`, `var(--radius-xl)`.

## Mengubah konten

Semua copy landing ada di `app/data/landing.ts` — statistik, studi kasus, layanan, testimoni, metrik, proses, tim, pricing, insight, FAQ, dan link footer. Konten halaman produk Nebula ada di `app/data/nebula.ts`. Saat nanti memakai CMS, ganti import data ini dengan `useFetch`/server route; struktur komponen tidak perlu berubah.

## Integrasi backend

Form **Schedule audit** membuka dialog, memvalidasi di client, lalu mengirim ke `POST /api/audit`. Server memvalidasi ulang dan:

- jika `NUXT_AUDIT_WEBHOOK_URL` diisi, payload diteruskan ke URL tersebut dengan `Authorization: Bearer <secret>` bila `NUXT_AUDIT_WEBHOOK_SECRET` diisi;
- jika kosong, payload hanya dicatat di log server.

Salin `.env.example` menjadi `.env`. Di produksi, ganti handler `console.info`/webhook dengan provider yang dipilih (CRM, tiket, email) dan pertimbangkan rate limit di layer edge/provider.

## Animasi & performa

- Reveal on scroll memakai satu `IntersectionObserver` bersama, hanya `opacity` + `transform`; konten tetap terlihat jika JavaScript mati.
- Testimonial ticker berjalan linear infinite dari kanan ke kiri dengan dua salinan track agar loop mulus; berhenti saat hover/focus dan menjadi scroll horizontal saat `prefers-reduced-motion`.
- Hero memakai CSS keyframes; modal, menu mobile, FAQ, harga, dan hover memakai transisi CSS.
- `prefers-reduced-motion` dihormati secara global.
- Gambar/ilustrasi seluruhnya inline SVG/CSS, tanpa request aset gambar eksternal.
- Font dan ikon dibundel lokal; tidak ada request pihak ketiga saat runtime.

## Deployment

Build menghasilkan Node server Nitro (`.output/server/index.mjs`). Untuk hosting statis, jalankan `pnpm generate` dan unggah `.output/public`; form audit membutuhkan Node/serverless (Vercel, Netlify, Cloudflare, dsb.) atau endpoint backend terpisah.
