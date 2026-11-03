import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;

/** id artikel = "id/judul-artikel" → slug "judul-artikel" */
export function postSlug(post: Post) {
  return post.id.split('/').slice(1).join('/');
}

export function postLang(post: Post): Lang {
  return post.id.startsWith('en/') ? 'en' : 'id';
}

export async function getPosts(lang: Lang) {
  const posts = await getCollection(
    'blog',
    (p) => postLang(p) === lang && (import.meta.env.DEV || !p.data.draft),
  );
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function readingMinutes(body = '') {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
