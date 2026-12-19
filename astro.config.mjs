import { defineConfig } from 'astro/config';
import mql5Grammar from './src/shiki/mql5.tmLanguage.json';

// Domain produksi (canonical URL, RSS & sitemap).
export default defineConfig({
  site: 'https://astro-mql5-blog.pages.dev',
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
