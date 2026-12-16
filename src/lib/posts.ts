import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'post'>;

/**
 * Prefix a root-relative path with the configured base path.
 * Production builds use "/", PR preview builds use "/pr-preview/pr-N/".
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}

/** Hugo-compatible URL segment for slugs, tags and categories ("Edge AI" -> "edge-ai"). */
export function urlize(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\p{L}\p{M}\p{N}_.~-]/gu, '');
}

export function postSlug(post: Post): string {
  return post.data.slug ?? post.id.replace(/\/index$/, '');
}

export function postUrl(post: Post): string {
  return withBase(`/p/${postSlug(post)}/`);
}

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('post', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const termUrl = (kind: 'tags' | 'categories', name: string) => withBase(`/${kind}/${urlize(name)}/`);

export function groupBy(posts: Post[], key: 'tags' | 'categories') {
  const map = new Map<string, { name: string; posts: Post[] }>();
  for (const p of posts) {
    for (const name of p.data[key]) {
      const k = urlize(name);
      if (!map.has(k)) map.set(k, { name, posts: [] });
      map.get(k)!.posts.push(p);
    }
  }
  return map;
}

const TIME_ZONE = 'Asia/Taipei';

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit', timeZone: TIME_ZONE });
}

/** Year of a date in the site's time zone, matching formatDate() rather than the build machine's zone. */
export function yearOf(d: Date): number {
  return Number(d.toLocaleDateString('en-US', { year: 'numeric', timeZone: TIME_ZONE }));
}
