import type { APIRoute } from 'astro';
import { getPublishedPosts, markdownToPlainText } from '../lib/posts';

interface SearchEntry {
  title: string;
  description: string;
  category: string;
  tags: string[];
  url: string;
  date: string;
  text: string;
}

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();

  const index: SearchEntry[] = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    category: post.data.category,
    tags: post.data.tags,
    url: `/posts/${post.id}/`,
    date: post.data.pubDate.toISOString().slice(0, 10),
    text: markdownToPlainText(post.body ?? ''),
  }));

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
