import type { APIRoute } from 'astro';
import { CATEGORIES } from '../consts';
import { getAllTags, getPublishedPosts } from '../lib/posts';

interface SitemapEntry {
  path: string;
  lastmod?: string;
}

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://blog.example.com');
  const posts = await getPublishedPosts();
  const tags = await getAllTags();
  const buildDate = new Date().toISOString();

  const entries: SitemapEntry[] = [
    { path: '/', lastmod: buildDate },
    { path: '/cari/', lastmod: buildDate },
    { path: '/tag/', lastmod: buildDate },
    ...CATEGORIES.map((category) => ({ path: `/kategori/${category.slug}/`, lastmod: buildDate })),
    ...tags.map((tag) => ({ path: `/tag/${tag.slug}/`, lastmod: buildDate })),
    ...posts.map((post) => ({
      path: `/posts/${post.id}/`,
      lastmod: (post.data.updatedDate ?? post.data.pubDate).toISOString(),
    })),
  ];

  const urls = entries
    .map(({ path, lastmod }) => {
      const loc = new URL(path, base).toString();
      return `  <url>
    <loc>${loc}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
