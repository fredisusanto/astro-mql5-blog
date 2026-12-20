# Perubahan yang disiapkan

Paket ini menambahkan halaman 404 yang lebih membantu, header keamanan dan cache untuk Cloudflare Pages, ilustrasi hero responsif, serta generator ilustrasi opsional melalui Cloudflare Workers AI.

## File

- `src/pages/404.astro` — halaman 404 memakai `BaseLayout` yang sudah tersedia.
- `public/_headers` — kebijakan keamanan dasar dan cache aset statis.
- `src/components/Hero.astro` — hero halaman depan dengan grafik SVG lokal sebagai fallback.
- `src/pages/index.astro` — memakai komponen hero.
- `scripts/generate-images.mjs` — membuat gambar hero PNG dengan Workers AI.
- `docs/IMAGE_GENERATION.md` — langkah menjalankan generator dengan kredensial lokal.

Gambar AI bersifat opsional. Tanpa gambar yang dibuat, hero tetap tampil dengan ilustrasi SVG sehingga build tidak bergantung pada token Cloudflare.

## Setelah push

Cloudflare Pages akan membangun ulang dari branch yang terhubung. Pastikan hasil build menyertakan `dist/404.html` dan `dist/_headers`, lalu uji halaman yang tidak ada serta header response melalui deployment.
