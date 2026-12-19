# Astro Static Blog — MT5 / Market Research / Risk

Blog statis berbasis Astro dengan content collection Markdown, syntax highlighting bawaan Shiki, 3 kategori tetap, RSS feed, sitemap, halaman tag, dan pencarian client-side.

## Dependency

Hanya **satu**: `astro`. Tidak ada `@astrojs/rss`, tidak ada `@astrojs/sitemap`, tidak ada Tailwind, tidak ada database. RSS, sitemap, dan indeks pencarian dibuat sebagai static endpoint Astro biasa.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output ke dist/
npm run preview
```

## Struktur

```
astro-mql5-blog/
├── astro.config.mjs          # konfigurasi Shiki + grammar MQL5
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── consts.ts             # judul situs + definisi 3 kategori
    ├── content.config.ts     # schema content collection
    ├── content/
    │   └── posts/            # <-- tulis artikel di sini (Markdown)
    │       ├── ea-order-management-aman.md
    │       ├── struktur-pasar-sesi-london.md
    │       └── position-sizing-dan-drawdown.md
    ├── components/
    │   ├── Header.astro      # menu kategori + Tag + Cari
    │   ├── Footer.astro      # tautan RSS & sitemap
    │   └── PostCard.astro
    ├── layouts/
    │   └── BaseLayout.astro
    ├── lib/
    │   └── posts.ts          # helper post, tag, slugify, markdown -> teks
    ├── pages/
    │   ├── index.astro
    │   ├── 404.astro
    │   ├── cari.astro            # pencarian client-side
    │   ├── posts/[...slug].astro
    │   ├── kategori/[category].astro
    │   ├── tag/index.astro       # daftar semua tag
    │   ├── tag/[tag].astro       # arsip per tag
    │   ├── rss.xml.ts            # /rss.xml
    │   ├── sitemap.xml.ts        # /sitemap.xml
    │   ├── robots.txt.ts         # /robots.txt
    │   └── search-index.json.ts  # /search-index.json
    ├── shiki/
    │   └── mql5.tmLanguage.json   # grammar MQL5 kustom
    └── styles/
        └── global.css
```

## Menambah artikel

Buat file baru di `src/content/posts/`, misalnya `src/content/posts/nama-slug.md`:

```markdown
---
title: 'Judul Artikel'
description: 'Ringkasan satu kalimat untuk kartu dan meta description.'
pubDate: 2026-12-20
category: 'risk-backtest'   # mt5-mql5 | market-research | risk-backtest
tags: ['risk', 'backtest']
draft: false
---

Isi artikel...
```

URL artikel mengikuti nama file: `/posts/nama-slug`. Tag otomatis muncul di `/tag` dan `/tag/<slug>` — slug dibuat dari label (`Expert Advisor` → `expert-advisor`), jadi tidak perlu mendaftarkan tag secara manual.

## Syntax highlighting

| Bahasa | Fence |
| --- | --- |
| MQL5 | ` ```mql5 ` |
| Python | ` ```python ` |
| C++ | ` ```cpp ` |
| Bash / JSON / YAML | ` ```bash `, ` ```json `, ` ```yaml ` |

Shiki sudah menyertakan `python`, `cpp`, `bash`, `json`, `yaml`. MQL5 didaftarkan lewat grammar kustom minimal di `src/shiki/mql5.tmLanguage.json` dan dipasang di `astro.config.mjs`:

```js
shikiConfig: {
  theme: 'github-dark',
  wrap: false,
  langs: [mql5Grammar],
}
```

## RSS, sitemap, robots

| URL | Isi |
| --- | --- |
| `/rss.xml` | RSS 2.0 seluruh artikel terbit (dengan `<category>` per tag) |
| `/sitemap.xml` | Semua halaman: beranda, kategori, tag, artikel (dengan `lastmod`) |
| `/robots.txt` | `Allow: /` + baris `Sitemap:` |

Ketiganya memakai `site` dari `astro.config.mjs`, jadi **ganti `site` ke domain final sebelum deploy** agar URL absolutnya benar.

## Pencarian client-side

- Saat build, `search-index.json.ts` menghasilkan `/search-index.json` berisi judul, deskripsi, kategori, tag, dan ~1.200 karakter pertama tiap artikel (blok kode dibuang).
- Halaman `/cari` memuat indeks itu sekali, lalu menyaring di browser dengan skor sederhana: judul (5) > tag (3) > deskripsi (2) > isi (1). Maksimal 20 hasil.
- Tidak ada server, tidak ada API call per ketikan. Untuk arsip ratusan artikel, ukuran indeks masih wajar (puluhan–ratusan KB).

## Deploy ke Cloudflare Pages

1. Push folder ini ke repository GitHub/GitLab.
2. Buka **Workers & Pages → Create → Pages → Connect to Git**, pilih repo dan branch `main`.
3. Isi build settings:
   - **Framework preset**: Astro
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version**: 20 atau lebih baru (bisa dipatok lewat file `.nvmrc`)
4. Deploy. Situs langsung online di `<project>.pages.dev`.
5. Tambahkan custom domain di tab **Custom domains**.

Semua halaman di-prerender saat build dan tidak ada Functions, jadi request ke aset statis tidak dihitung ke kuota Workers — tidak ada batas request harian.

## Sebelum go-live

- Ganti `site` di `astro.config.mjs` dengan domain final (dipakai untuk canonical URL, RSS, dan sitemap).
- Ganti `SITE.title`, `SITE.author`, dan `SITE.description` di `src/consts.ts`.
- Daftarkan `/sitemap.xml` di Google Search Console / Bing Webmaster setelah domain aktif.
