import { readFile, readdir, access } from 'node:fs/promises';
const dist = new URL('../dist/', import.meta.url);
const fail = [];
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((e) =>
        e.isDirectory() ? walk(new URL(`${e.name}/`, dir)) : [new URL(e.name, dir)]
      )
    )
  ).flat();
}
const files = await walk(dist);
const htmlFiles = files.filter((f) => f.pathname.endsWith('.html'));
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const relative = file.pathname.slice(dist.pathname.length);
  const is404 = relative === '404.html';
  const path = relative.replace(/index\.html$/, '');
  const page = new URL(path, 'https://tokendance.ai/');
  if ((html.match(/<h1[ >]/g) ?? []).length !== 1) fail.push(`${path}: must have one h1`);
  if (!html.includes('<meta name="description"')) fail.push(`${path}: missing description`);
  if (!is404 && !html.includes(`rel="canonical" href="${page.href}"`))
    fail.push(`${path}: incorrect canonical`);
  if (!is404 && (!html.includes('hreflang="en"') || !html.includes('hreflang="zh-Hans"')))
    fail.push(`${path}: missing language alternate`);
  if (/Astro SEO Theme|TechCorp|david-rueda|astro-seo-theme\.vercel/.test(html))
    fail.push(`${path}: template content`);
  for (const script of html.matchAll(
    /<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs
  )) {
    try {
      JSON.parse(script[1]);
    } catch {
      fail.push(`${path}: invalid structured data`);
    }
  }
  for (const attr of html.matchAll(/(?:href|src)="([^"\s]+)"/g)) {
    const link = attr[1].replaceAll('&amp;', '&');
    if (/^(mailto:|https?:\/\/|data:)/.test(link)) continue;
    const url = new URL(link, page);
    if (url.origin !== page.origin) continue;
    const target = new URL(`.${url.pathname}`, dist);
    let targetHtml;
    try {
      if (url.pathname.endsWith('/')) {
        targetHtml = await readFile(new URL('index.html', target), 'utf8');
      } else {
        await access(target);
      }
      if (
        url.hash &&
        targetHtml &&
        !targetHtml.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`)
      )
        fail.push(`${path}: missing anchor ${link}`);
    } catch {
      fail.push(`${path}: broken local link ${link}`);
    }
  }
}
await access(new URL('social-preview.png', dist));
const sitemap = await readFile(new URL('sitemap-0.xml', dist), 'utf8');
if ((sitemap.match(/<loc>/g) ?? []).length !== 8 || /\/es\/|\/404/.test(sitemap))
  fail.push('Sitemap must contain the eight public localized pages');
if (fail.length) {
  console.error(fail.join('\n'));
  process.exit(1);
}
console.log(
  `Verified ${htmlFiles.length} HTML pages: internal links/assets, anchors, metadata, structured data, and sitemap.`
);
