import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  isPublished,
  contentSlug,
  contentPath,
  translationOf,
  validateTranslations,
} from '../src/lib/publication.ts';
const now = new Date('2026-12-06T12:00:00Z');
const base = { draft: false, noindex: false, pubDate: new Date('2026-12-01') };
test('published content is visible, including a non-indexable direct URL', () => {
  assert.equal(isPublished(base, now), true);
  assert.equal(isPublished({ ...base, noindex: true }, now), true);
});
test('draft and future posts are never published', () => {
  assert.equal(isPublished({ ...base, draft: true }, now), false);
  assert.equal(isPublished({ ...base, pubDate: new Date('2999-01-01') }, now), false);
});
test('publication boundary is inclusive', () =>
  assert.equal(isPublished({ ...base, pubDate: now }, now), true));
test('nested slugs and non-ASCII URLs retain their structure', () => {
  assert.equal(contentSlug('zh/guides/部署'), 'guides/部署');
  assert.equal(contentPath('blog', 'zh', 'zh/guides/部署'), '/zh/blog/guides/%E9%83%A8%E7%BD%B2/');
});
test('content outside supported locale folders fails the build', () => {
  for (const id of ['post', 'fr/post', 'en/', 'en/../post']) assert.throws(() => contentSlug(id));
});
test('translation keys support different slugs without inventing missing translations', () => {
  const en = { id: 'en/english', data: { ...base, translationKey: 'shared' } };
  const zh = { id: 'zh/chinese', data: { ...base, translationKey: 'shared' } };
  assert.equal(translationOf(en, [en, zh], 'zh'), zh);
  assert.equal(translationOf(en, [en], 'zh'), undefined);
});
test('matching slugs work without translation keys', () => {
  const entries = [
    { id: 'en/post', data: base },
    { id: 'zh/post', data: base },
  ];
  assert.equal(translationOf(entries[0], entries, 'zh'), entries[1]);
});
test('duplicate translation keys in a locale fail instead of linking to an arbitrary article', () => {
  assert.throws(() =>
    validateTranslations([
      { id: 'en/first', data: { ...base, translationKey: 'same' } },
      { id: 'en/second', data: { ...base, translationKey: 'same' } },
    ])
  );
  assert.doesNotThrow(() =>
    validateTranslations([
      { id: 'en/post', data: base },
      { id: 'zh/post', data: base },
    ])
  );
});
