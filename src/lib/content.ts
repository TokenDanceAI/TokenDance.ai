import { getCollection, type CollectionEntry } from 'astro:content';
import rss from '@astrojs/rss';
import {
  isPublished,
  contentSlug,
  contentPath,
  validateTranslations,
  type ContentSection,
  type ContentLocale,
} from './publication';
import { contentCopy } from '../data/content';
export { contentSlug, contentPath, translationOf } from './publication';
export type Entry = CollectionEntry<'blog'> | CollectionEntry<'case-studies'>;

export async function publishedEntries(section: ContentSection) {
  const all = await getCollection(section);
  validateTranslations(all);
  return all
    .filter((entry) => isPublished(entry.data))
    .sort(
      (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id)
    );
}
export async function listedEntries(section: ContentSection, locale: ContentLocale) {
  return (await publishedEntries(section)).filter(
    (entry) => entry.id.startsWith(`${locale}/`) && !entry.data.noindex
  );
}
export async function contentPaths(section: ContentSection, locale: ContentLocale) {
  return (await publishedEntries(section))
    .filter((entry) => entry.id.startsWith(`${locale}/`))
    .map((entry) => ({ params: { slug: contentSlug(entry.id) }, props: { entry } }));
}
export function displayDate(date: Date, locale: ContentLocale) {
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(date);
}
export function readingMinutes(body: string) {
  const chinese = body.match(/[\u3400-\u9fff]/g)?.length ?? 0;
  const words = body.replace(/[\u3400-\u9fff]/g, '').match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(chinese / 350 + words / 220));
}
export async function blogFeed(locale: ContentLocale, site: URL) {
  const c = contentCopy[locale];
  return rss({
    title: `TokenDance — ${c.blog.title}`,
    description: c.blog.description,
    site,
    items: (await listedEntries('blog', locale)).map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.pubDate,
      link: contentPath('blog', locale, entry.id),
    })),
    customData: `<language>${locale === 'zh' ? 'zh-Hans' : 'en'}</language>`,
  });
}
