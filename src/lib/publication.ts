export type ContentLocale = 'en' | 'zh';
export type ContentSection = 'blog' | 'case-studies';
export interface Publication {
  id: string;
  data: { draft: boolean; noindex: boolean; pubDate: Date; translationKey?: string };
}

export function isPublished(data: Publication['data'], now = new Date()) {
  return !data.draft && data.pubDate.valueOf() <= now.valueOf();
}

export function contentSlug(id: string) {
  const [locale, ...parts] = id.split('/');
  if (
    !['en', 'zh'].includes(locale) ||
    !parts.length ||
    parts.some((part) => !part || part === '..')
  )
    throw new Error(`Content must be inside en/ or zh/: ${id}`);
  return parts.join('/');
}

export function contentPath(section: ContentSection, locale: ContentLocale, id: string) {
  return `${locale === 'zh' ? '/zh' : ''}/${section}/${contentSlug(id).split('/').map(encodeURIComponent).join('/')}/`;
}

export function translationOf<T extends Publication>(
  entry: T,
  entries: T[],
  locale: ContentLocale
) {
  const key = entry.data.translationKey ?? contentSlug(entry.id);
  return entries.find(
    (candidate) =>
      candidate.id.startsWith(`${locale}/`) &&
      (candidate.data.translationKey ?? contentSlug(candidate.id)) === key
  );
}

export function validateTranslations(entries: Publication[]) {
  const keys = new Set<string>();
  for (const entry of entries) {
    contentSlug(entry.id);
    const key = `${entry.id.split('/')[0]}/${entry.data.translationKey ?? contentSlug(entry.id)}`;
    if (keys.has(key)) throw new Error(`Duplicate translation key: ${key}`);
    keys.add(key);
  }
}
