import { writeFile, rm, readFile, access } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

const root = new URL('../', import.meta.url);
const created = [];
const fixtures = [
  ['en/__acceptance-draft.md', 'draft: true', 'Hidden draft'],
  ['en/__acceptance-future.md', 'pubDate: 2999-01-01', 'Future article'],
  ['en/__acceptance-noindex.md', 'noindex: true', 'Unlisted article'],
  ['en/__acceptance-untranslated.md', '', 'Untranslated article'],
  ['en/__acceptance-english.md', 'translationKey: acceptance-translation', 'English translation'],
  ['zh/__acceptance-中文.md', 'translationKey: acceptance-translation', '中文译文'],
];
function run(command) {
  const result = spawnSync('npm', ['run', command], { cwd: root, stdio: 'inherit' });
  assert.equal(result.status, 0, `npm run ${command} failed`);
}
try {
  for (const [name, fields, title] of fixtures) {
    const path = new URL(`src/content/blog/${name}`, root);
    const text = `---\ntitle: ${title}\ndescription: Temporary build acceptance fixture for publication and translation checks\npubDate: 2026-01-01\n${fields}\n---\n## Acceptance\n\nTemporary content for publication checks.\n`;
    // A future date overrides the default date without duplicate YAML keys.
    await writeFile(
      path,
      fields.startsWith('pubDate:') ? text.replace('pubDate: 2026-01-01\n', '') : text,
      { flag: 'wx' }
    );
    created.push(path);
  }
  run('build');
  run('verify');
  for (const slug of ['draft', 'future'])
    await assert.rejects(access(new URL(`dist/blog/__acceptance-${slug}/index.html`, root)));
  const index = await readFile(new URL('dist/blog/index.html', root), 'utf8');
  assert.ok(!index.includes('Unlisted article'));
  const noindex = await readFile(
    new URL('dist/blog/__acceptance-noindex/index.html', root),
    'utf8'
  );
  assert.match(noindex, /name="robots" content="noindex/);
  assert.ok(!noindex.includes('hreflang='));
  const untranslated = await readFile(
    new URL('dist/blog/__acceptance-untranslated/index.html', root),
    'utf8'
  );
  assert.ok(!untranslated.includes('hreflang="zh-Hans"'));
  assert.match(untranslated, /class="language" href="\/zh\/blog\/"/);
  const translated = await readFile(
    new URL('dist/blog/__acceptance-english/index.html', root),
    'utf8'
  );
  assert.match(
    translated,
    /hreflang="zh-Hans" href="https:\/\/tokendance.ai\/zh\/blog\/__acceptance-%E4%B8%AD%E6%96%87\/"/
  );
  console.log(
    'Build acceptance passed: drafts, future dates, noindex, missing translations, and different translated slugs.'
  );
} finally {
  for (const path of created) await rm(path);
  // Always leave the production output free of acceptance fixtures.
  run('build');
  run('verify');
}
