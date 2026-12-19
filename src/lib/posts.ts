import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** Semua post yang sudah terbit, terbaru lebih dulu. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Post terbit untuk satu kategori. */
export async function getPostsByCategory(category: string): Promise<Post[]> {
  const posts = await getPublishedPosts();
  return posts.filter((post) => post.data.category === category);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(date);
}

/** Ubah label tag menjadi slug URL: "Expert Advisor" -> "expert-advisor". */
export function slugifyTag(tag: string): string {
  return tag
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface TagInfo {
  slug: string;
  label: string;
  count: number;
}

/** Semua tag unik beserta jumlah pemakaiannya. */
export async function getAllTags(): Promise<TagInfo[]> {
  const posts = await getPublishedPosts();
  const map = new Map<string, TagInfo>();

  for (const post of posts) {
    for (const tag of post.data.tags) {
      const slug = slugifyTag(tag);
      if (!slug) continue;
      const existing = map.get(slug);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(slug, { slug, label: tag, count: 1 });
      }
    }
  }

  return [...map.values()].sort((a, b) => a.label.localeCompare(b.label, 'id'));
}

/** Post terbit yang memiliki tag tertentu (berdasarkan slug). */
export async function getPostsByTag(slug: string): Promise<Post[]> {
  const posts = await getPublishedPosts();
  return posts.filter((post) => post.data.tags.some((tag) => slugifyTag(tag) === slug));
}

/** Ringkas Markdown mentah menjadi teks polos untuk indeks pencarian. */
export function markdownToPlainText(markdown: string, maxLength = 1200): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ') // blok kode
    .replace(/`[^`]*`/g, ' ') // inline code
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // gambar
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // tautan -> teks
    .replace(/^#{1,6}\s+/gm, ' ') // heading
    .replace(/^>\s?/gm, ' ') // blockquote
    .replace(/[*_~]{1,3}/g, '') // penekanan
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}
