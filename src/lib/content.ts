import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'articles'>;
export type Author = CollectionEntry<'authors'>;

export async function getArticles() {
  const all = await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.draft);
  // Every article must name a real journalist: the author is the file name in src/content/authors/.
  // An unknown author stops the build, so the site never shows a story with no byline.
  const authorIds = new Set((await getCollection('authors')).map((a) => a.id));
  const orphans = all.filter((a) => !authorIds.has(a.data.author));
  if (orphans.length) {
    throw new Error(
      `Unknown author in ${orphans.map((a) => `${a.id}.md ("${a.data.author}")`).join(', ')}. ` +
      `Use one of: ${[...authorIds].join(', ')}, or add the journalist to src/content/authors/ first.`,
    );
  }
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getAuthorsById() {
  const authors = await getCollection('authors');
  return new Map(authors.map((a) => [a.id, a]));
}

export function readingTime(body = '') {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 230))} min read`;
}

export function initials(name: string) {
  return name.split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase();
}

const fmt = new Intl.DateTimeFormat('en-CA', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export const formatDate = (d: Date) => fmt.format(d);
