# Corvus — Nuxt Landing Page Template

Template landing page modern untuk produk digital dan layanan B2B, dengan implementasi contoh untuk brand **Corvus** — perusahaan cybersecurity enterprise. Dibangun dengan **Nuxt 4 + Vue 3 + TypeScript**, static-first, ringan, dan siap dihubungkan ke backend atau CRM.

Repo ini bukan hanya satu halaman: tersedia landing page utama, halaman produk **Nebula**, halaman konversi **Schedule Audit**, halaman detail **studi kasus**, halaman legal, serta form audit yang bisa dipakai ulang.

## Landing page ini untuk apa?

Template ini cocok untuk website marketing yang fokus pada lead generation, demo, atau konsultasi. Bukan katalog produk atau toko online. Cocok digunakan untuk:

- **SaaS dan produk B2B** — menampilkan fitur, pricing, studi kasus, integrasi, dan CTA demo.
- **Cybersecurity, IT services, dan managed services** — halaman layanan, trust signal, sertifikasi, dan booking assessment.
- **Agensi dan konsultan** — portofolio layanan, proses kerja, tim, testimoni, dan form kontak.
- **Startup dan peluncuran produk** — halaman produk baru, metrik, FAQ, dan waitlist/demo.
- **Company profile dan professional services** — profil perusahaan, layanan, paket harga, insight, dan halaman legal.

Bisa juga diadaptasi untuk fintech, healthtech, developer tools, produk AI, atau layanan edukasi dengan mengganti copy, warna, dan data di `app/data/`. Kurang pas untuk e-commerce, katalog dengan banyak SKU, atau blog multi-author tanpa penyesuaian.

## Halaman

- `/` — landing page utama: hero, tentang, studi kasus, layanan, misi, kapabilitas, testimoni, proses, tim, pricing, insight, FAQ, dan CTA.
- `/nebula` — halaman produk: operating layer, metrik, platform, integrasi, proof/testimoni, trust, FAQ, dan CTA.
- `/schedule-audit` — halaman konversi: hero dengan form audit, alur working session, promise/testimoni, dan FAQ.
- `/privacy` — halaman Privacy Policy.
- `/terms` — halaman Terms & Conditions.

Semua halaman di-prerender saat build. Dialog audit global tersedia lewat `useAudit()` dan bisa dibuka dari header/CTA.

## Fitur utama

- **Static-first dan SEO-ready** — halaman di-prerender, metadata per halaman, Open Graph/Twitter card, dan JSON-LD.
- **Form audit** — dialog dan halaman `/schedule-audit` sama-sama mengirim ke `POST /api/audit`; validasi di client dan server, honeypot, dan consent.
- **Backend opsional** — payload bisa diteruskan ke webhook/CRM/email dengan bearer secret dari environment.
- **Konten terpusat** — seluruh copy, pricing, FAQ, testimoni, dan link ada di file data TypeScript.
- **Native CSS + design tokens** — tanpa runtime CSS-in-JS dan tanpa framework animasi berat.
- **Aset lokal** — font Inter/Geist Mono via Fontsource, ikon Lucide, dan ilustrasi inline SVG/CSS; tidak ada request pihak ketiga saat runtime.
- **Responsif dan aksesibel** — mobile nav, dialog, FAQ, focus state, dan dukungan `prefers-reduced-motion`.

## Stack

- **Nuxt 4.7** (Vue 3.5, Vue Router 5, Nitro) — prerender untuk `/`, `/nebula`, `/schedule-audit`, `/privacy`, `/terms`
- **TypeScript** strict
- **Native CSS + design tokens**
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
  components/                 # komponen UI: tombol, kartu, FAQ, dialog, AuditRequestForm, NebulaConsole
  sections/                   # section landing + sections/nebula + sections/audit + sections/cases
  pages/index.vue             # komposisi landing
  pages/nebula.vue            # halaman produk Nebula by Corvus
  pages/schedule-audit.vue    # halaman Schedule audit
  pages/cases/[slug].vue      # halaman detail studi kasus
  pages/privacy.vue           # halaman legal
  pages/terms.vue
  data/landing.ts             # seluruh konten landing (typed)
  data/nebula.ts              # konten halaman produk Nebula (typed)
  data/audit.ts               # konten halaman Schedule audit (typed)
  data/cases.ts               # konten detail studi kasus (typed)
  composables/useAudit.ts     # state dialog audit
  plugins/reveal.ts           # directive v-reveal (IntersectionObserver)
server/api/audit.post.ts      # endpoint form audit
```

## Kustomisasi cepat

- **Brand dan meta** — ubah title, description, Open Graph, dan theme color di `nuxt.config.ts`.
- **Warna, tipografi, spacing** — ubah token di `:root` pada `app/assets/css/main.css`.
- **Konten** — ubah copy di `app/data/landing.ts`, `app/data/nebula.ts`, dan `app/data/audit.ts`.
- **Form dan CTA** — atur `AuditDialog.vue`, `AuditRequestForm.vue`, dan `useAudit.ts`.
- **Halaman legal** — edit `app/pages/privacy.vue` dan `app/pages/terms.vue`.
- **Tambah halaman** — buat file di `app/pages/`, lalu tambahkan `prerender: true` di `routeRules` bila perlu.
- **Hapus halaman** — hapus page, section, data, dan `routeRules` terkait.

Saat nanti memakai CMS, ganti import data di folder `app/data/` dengan `useFetch` atau server route; struktur komponen tidak perlu berubah.

## Design tokens

Token desain mencakup palette, semantic surface/text, spacing, radius, tipografi, layout, dan ukuran kontrol. Nilai primitif ada di `:root` pada `app/assets/css/main.css`; komponen memakai variabel seperti `var(--ink-900)`, `var(--accent-500)`, dan `var(--radius-xl)`.

## Integrasi backend

Form audit — baik dialog maupun form di `/schedule-audit` — memvalidasi input di client lalu mengirim ke `POST /api/audit`. Server memvalidasi ulang dan:

- jika `NUXT_AUDIT_WEBHOOK_URL` diisi, payload diteruskan ke URL tersebut dengan `Authorization: Bearer <secret>` bila `NUXT_AUDIT_WEBHOOK_SECRET` diisi;
- jika kosong, hanya metadata non-PII (source, waktu kirim, dan status context) yang dicatat di log server.

Salin `.env.example` menjadi `.env`. Jangan commit `.env` atau secret. Di produksi, ganti handler webhook dengan provider yang dipilih (CRM, tiket, email) dan tambahkan rate limit di layer aplikasi atau edge/provider.

## Animasi dan performa

- Reveal on scroll memakai satu `IntersectionObserver` bersama, hanya `opacity` + `transform`; konten tetap terlihat jika JavaScript mati.
- Testimonial ticker berjalan linear infinite dari kanan ke kiri dengan dua salinan track agar loop mulus; berhenti saat hover/focus dan menjadi scroll horizontal saat `prefers-reduced-motion`.
- Hero memakai CSS keyframes; modal, menu mobile, FAQ, harga, dan hover memakai transisi CSS.
- `prefers-reduced-motion` dihormati secara global.
- Gambar/ilustrasi seluruhnya inline SVG/CSS, tanpa request aset gambar eksternal.
- Font dan ikon dibundel lokal; tidak ada request pihak ketiga saat runtime.

## Deployment

Build menghasilkan Node server Nitro (`.output/server/index.mjs`). Untuk hosting statis, jalankan `pnpm generate` dan unggah `.output/public`; form audit membutuhkan Node/serverless (Vercel, Netlify, Cloudflare, dsb.) atau endpoint backend terpisah.
