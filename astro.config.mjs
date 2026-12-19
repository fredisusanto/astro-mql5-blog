import { defineConfig } from 'astro/config';
import mql5Grammar from './src/shiki/mql5.tmLanguage.json';

// Ganti dengan domain final Anda (dipakai untuk canonical URL & sitemap nanti).
export default defineConfig({
  site: 'https://blog.example.com',
  markdown: {
    // Shiki sudah bawaan Astro: tanpa dependency tambahan.
    // 'python' & 'cpp' sudah tersedia di Shiki; 'mql5' didaftarkan lewat grammar kustom di bawah.
    shikiConfig: {
      theme: 'github-dark',
      wrap: false,
      langs: [mql5Grammar],
    },
  },
});
