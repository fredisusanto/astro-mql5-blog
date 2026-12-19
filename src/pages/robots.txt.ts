import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://blog.example.com');
  const body = `User-agent: *
Allow: /

Sitemap: ${new URL('/sitemap.xml', base).toString()}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
