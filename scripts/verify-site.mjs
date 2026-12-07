import { readFile, readdir, access } from 'node:fs/promises';
import sharp from 'sharp';
const dist = new URL('../dist/', import.meta.url);
const origin = 'https://tokendance.ai';
const failures = [];
const report = (path, message) => failures.push(`${path}: ${message}`);
const decode = (text) =>
  text.replace(/&(?:amp|quot|apos|lt|gt|#(\d+)|#x([\da-f]+));/gi, (entity, decimal, hex) =>
    decimal || hex
      ? String.fromCodePoint(parseInt(decimal ?? hex, decimal ? 10 : 16))
      : ({ '&amp;': '&', '&quot;': '"', '&apos;': "'", '&lt;': '<', '&gt;': '>' }[entity] ?? entity)
  );
// Astro emits quoted attributes. Parse each generated start tag independently,
// so attribute order, single quotes, and encoded query parameters all work.
const tags = (html, name) =>
  [...html.matchAll(new RegExp(`<${name}\\b([^>]*?)/?>`, 'gi'))].map((match) =>
    Object.fromEntries(
      [...match[1].matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((attr) => [
        attr[1],
        decode(attr[2] ?? attr[3]),
      ])
    )
  );
async function walk(dir) {
  return (
    await Promise.all(
      (await readdir(dir, { withFileTypes: true })).map((entry) =>
        entry.isDirectory() ? walk(new URL(`${entry.name}/`, dir)) : [new URL(entry.name, dir)]
      )
    )
  ).flat();
}
const files = await walk(dist);
const pages = new Map();
const external = new Set();
const imageMetadata = new Map();
let linkCount = 0;
for (const file of files.filter((file) => file.pathname.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  const relative = file.pathname.slice(dist.pathname.length);
  const path = `/${relative.replace(/index\.html$/, '')}`;
  const head = html.split('</head>')[0];
  const meta = tags(head, 'meta');
  const links = tags(head, 'link');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => decode(match[1]));
  const noindex = meta.some((tag) => tag.name === 'robots' && /noindex/.test(tag.content));
  pages.set(path, { html, head, meta, links, ids, noindex });
  if ((html.match(/<h1\b/g) ?? []).length !== 1) report(path, 'must have exactly one h1');
  if (new Set(ids).size !== ids.length) report(path, 'duplicate element IDs');
  if (!/<html\b[^>]*lang="(?:en|zh-Hans)"/.test(html))
    report(path, 'missing supported document language');
  const title = decode(head.match(/<title>([^<]+)<\/title>/)?.[1] ?? '');
  if (!title || title.length > 60) report(path, 'missing title or title over 60 characters');
  const description = meta.find((tag) => tag.name === 'description')?.content;
  if (!description || description.length > 160) report(path, 'missing or overlong description');
  if (!noindex && description?.length < 50) report(path, 'description under 50 characters');
  if (!noindex && links.find((tag) => tag.rel === 'canonical')?.href !== origin + path)
    report(path, 'incorrect canonical');
  if (path === '/404.html' && !noindex) report(path, '404 must not be indexed');
  if (/Astro SEO Theme|TechCorp|david-rueda|astro-seo-theme\.vercel/.test(html))
    report(path, 'starter placeholder content');
  for (const property of ['og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt']) {
    if (!meta.some((tag) => tag.property === property && tag.content))
      report(path, `missing ${property}`);
  }
  if (!meta.some((tag) => tag.name === 'twitter:card' && tag.content === 'summary_large_image'))
    report(path, 'missing Twitter card');
  const og = (property) => meta.find((tag) => tag.property === property)?.content;
  const twitter = (name) => meta.find((tag) => tag.name === name)?.content;
  if (og('og:title') !== title || twitter('twitter:title') !== title)
    report(path, 'social titles must match the page title');
  if (og('og:description') !== description || twitter('twitter:description') !== description)
    report(path, 'social descriptions must match the page description');
  if (og('og:url') !== links.find((tag) => tag.rel === 'canonical')?.href)
    report(path, 'social URL must match the canonical');
  if (
    twitter('twitter:image') !== og('og:image') ||
    twitter('twitter:image:alt') !== og('og:image:alt')
  )
    report(path, 'Open Graph and Twitter image metadata must agree');
  const locale = path.startsWith('/zh/') ? 'zh' : 'en';
  if (og('og:locale') !== (locale === 'zh' ? 'zh_CN' : 'en_US'))
    report(path, 'incorrect Open Graph locale');
  const socialImage = og('og:image');
  if (!socialImage?.startsWith('https://')) report(path, 'social image must use absolute HTTPS');
  if (socialImage?.startsWith(`${origin}/`)) {
    try {
      if (!imageMetadata.has(socialImage))
        imageMetadata.set(
          socialImage,
          await sharp(new URL(`.${new URL(socialImage).pathname}`, dist).pathname).metadata()
        );
      const actual = imageMetadata.get(socialImage);
      if (
        og('og:image:width') !== String(actual.width) ||
        og('og:image:height') !== String(actual.height)
      )
        report(path, 'social image dimensions must match the actual file');
      const mime = `image/${actual.format === 'svg' ? 'svg+xml' : actual.format}`;
      if (og('og:image:type') !== mime)
        report(path, 'social image MIME type must match the actual file');
    } catch {
      report(path, 'social image must be a readable image file');
    }
  }
  if (og('og:type') === 'website' && socialImage !== `${origin}/social-preview-${locale}.png`)
    report(path, 'website sharing image must match its language');
  const scripts = [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs),
  ];
  if (!scripts.length) report(path, 'missing structured data');
  const schemas = [];
  for (const script of scripts) {
    try {
      const schema = JSON.parse(script[1]);
      schemas.push(...(schema['@graph'] ?? [schema]));
    } catch {
      report(path, 'invalid JSON-LD');
    }
  }
  if (path === '/' || path === '/zh/') {
    const body = html.split('</head>')[1] ?? '';
    const visibleText = (text) =>
      decode(text.replace(/<[^>]*>/g, ' '))
        .replace(/\s+/g, ' ')
        .trim();
    const content = visibleText(body.replace(/<script\b[^>]*>.*?<\/script>/gs, ''));
    const services = schemas.filter((schema) => schema['@type'] === 'Service');
    if (!services.length) report(path, 'homepage requires service structured data');
    for (const service of services) {
      if (
        !service.name ||
        !service.description ||
        !content.includes(visibleText(service.name)) ||
        !content.includes(visibleText(service.description)) ||
        service.provider?.['@id'] !== `${origin}/#organization`
      )
        report(path, 'service schema must describe visible content and its provider');
    }
    const faq = schemas.find((schema) => schema['@type'] === 'FAQPage');
    const questions = faq?.mainEntity;
    const faqMarkup = body.match(/<section\b[^>]*\bid="faq"[^>]*>(.*?)<\/section>/s)?.[1] ?? '';
    const visibleQuestions = [...faqMarkup.matchAll(/<details\b[^>]*>(.*?)<\/details>/gs)].map(
      (match) => visibleText(match[1])
    );
    if (
      !Array.isArray(questions) ||
      !questions.length ||
      questions.length !== visibleQuestions.length
    )
      report(path, 'FAQ schema must include exactly the visible homepage questions');
    for (const question of Array.isArray(questions) ? questions : []) {
      if (
        question['@type'] !== 'Question' ||
        !question.name ||
        !question.acceptedAnswer?.text ||
        !visibleQuestions.some(
          (text) =>
            text.includes(visibleText(question.name)) &&
            text.includes(visibleText(question.acceptedAnswer.text))
        )
      )
        report(path, 'FAQ schema must match visible questions and answers');
    }
  }
  if (meta.some((tag) => tag.property === 'og:type' && tag.content === 'article')) {
    const article = schemas.find((schema) => ['Article', 'BlogPosting'].includes(schema['@type']));
    if (
      !article?.author?.name ||
      !article.datePublished ||
      !article.dateModified ||
      article.url !== origin + path ||
      !article.image
    )
      report(path, 'incomplete article schema');
    if (article?.image !== og('og:image'))
      report(path, 'article schema image must match Open Graph');
    if (
      !schemas.some(
        (schema) => schema['@type'] === 'BreadcrumbList' && schema.itemListElement.length === 3
      )
    )
      report(path, 'missing article breadcrumb schema');
  }
}
async function checkLink(path, href) {
  if (!href || /^(mailto:|tel:|data:)/.test(href)) return;
  let target;
  try {
    target = new URL(href, origin + path);
  } catch {
    report(path, `malformed URL ${href}`);
    return;
  }
  if (target.origin !== origin) {
    if (target.protocol === 'https:') external.add(target.href);
    else if (!['http:'].includes(target.protocol)) report(path, `unexpected URL protocol ${href}`);
    return;
  }
  linkCount++;
  const pathname = target.pathname;
  const page = pages.get(pathname);
  try {
    if (!page) await access(new URL(`.${target.pathname}`, dist));
    if (target.hash && page && !page.ids.includes(decodeURIComponent(target.hash.slice(1))))
      report(path, `missing anchor ${href}`);
  } catch {
    report(path, `broken internal link or asset ${href}`);
  }
}
for (const [path, page] of pages) {
  for (const tag of [
    ...tags(page.html, 'a'),
    ...tags(page.html, 'link'),
    ...tags(page.html, 'script'),
    ...tags(page.html, 'img'),
  ]) {
    if (tag.href || tag.src) await checkLink(path, tag.href ?? tag.src);
    if (tag.srcset)
      for (const item of tag.srcset.split(',')) await checkLink(path, item.trim().split(/\s+/)[0]);
    if (
      tag.alt === undefined &&
      tag.src &&
      /\.(png|jpe?g|webp|avif|svg)(?:\?|$)/.test(tag.src) &&
      !tag.type
    )
      report(path, `image requires alt: ${tag.src}`);
  }
  for (const tag of page.meta.filter((tag) =>
    ['og:image', 'twitter:image'].includes(tag.property ?? tag.name)
  ))
    await checkLink(path, tag.content);
  if (!page.noindex) {
    const alternates = page.links.filter((tag) => tag.hreflang && tag.hreflang !== 'x-default');
    if (!alternates.some((tag) => tag.href === origin + path))
      report(path, 'missing self language alternate');
    for (const alternate of alternates) {
      const targetPath = new URL(alternate.href).pathname;
      const target = pages.get(targetPath);
      if (!target || target.noindex) {
        report(path, `invalid language alternate ${alternate.href}`);
        continue;
      }
      if (!target.links.some((tag) => tag.hreflang && tag.href === origin + path))
        report(path, `non-reciprocal alternate ${alternate.href}`);
      if (!target.html.includes(`<html lang="${alternate.hreflang}"`))
        report(path, `alternate has wrong language ${alternate.href}`);
    }
  }
}
const xmlLocations = (xml) =>
  [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => decode(match[1]));
const sitemapIndex = await readFile(new URL('sitemap-index.xml', dist), 'utf8');
const sitemapUrls = [];
for (const sitemapUrl of xmlLocations(sitemapIndex)) {
  await checkLink('/sitemap-index.xml', sitemapUrl);
  sitemapUrls.push(
    ...xmlLocations(await readFile(new URL(`.${new URL(sitemapUrl).pathname}`, dist), 'utf8'))
  );
}
const expected = [...pages].filter(([, page]) => !page.noindex).map(([path]) => origin + path);
if (new Set(sitemapUrls).size !== sitemapUrls.length) report('sitemap', 'duplicate URLs');
for (const url of expected) if (!sitemapUrls.includes(url)) report('sitemap', `missing ${url}`);
for (const url of sitemapUrls)
  if (!expected.includes(url)) report('sitemap', `non-indexable or missing page ${url}`);
for (const prefix of ['', '/zh']) {
  const path = `${prefix}/rss.xml`;
  const feed = await readFile(new URL(`.${path}`, dist), 'utf8');
  const language = prefix ? 'zh-Hans' : 'en';
  if (!feed.includes(`<language>${language}</language>`)) report(path, 'incorrect feed language');
  const feedLinks = [...feed.matchAll(/<item>(.*?)<\/item>/gs)].map((match) =>
    decode(match[1].match(/<link>([^<]+)<\/link>/)?.[1] ?? '')
  );
  const articles = expected.filter(
    (url) =>
      new URL(url).pathname.startsWith(`${prefix}/blog/`) &&
      new URL(url).pathname !== `${prefix}/blog/`
  );
  if (
    new Set(feedLinks).size !== feedLinks.length ||
    articles.some((url) => !feedLinks.includes(url)) ||
    feedLinks.some((url) => !articles.includes(url))
  )
    report(path, 'feed must include exactly the published, indexable blog articles');
  for (const href of feedLinks) await checkLink(path, href);
}
const redirects = await readFile(new URL('_redirects', dist), 'utf8');
for (const rule of redirects.split('\n').filter((line) => line.trim() && !line.startsWith('#'))) {
  const source = rule.trim().split(/\s+/)[0];
  if (
    source.startsWith('/blog') ||
    source.startsWith('/case-studies') ||
    source.startsWith('/zh/blog') ||
    source.startsWith('/zh/case-studies')
  )
    report('_redirects', `content routes must not be intercepted: ${source}`);
}
const robots = await readFile(new URL('robots.txt', dist), 'utf8');
for (const path of ['/contact/', '/zh/contact/']) {
  const html = pages.get(path)?.html ?? '';
  const form = tags(html, 'form').find((form) => form.class === 'contact-box');
  if (form?.action !== 'https://api.web3forms.com/submit' || form.method !== 'POST')
    report(path, 'contact form must post to Web3Forms');
  const inputs = tags(html, 'input');
  if (
    !inputs.some((input) => input.name === 'access_key' && /^[\da-f-]{36}$/.test(input.value ?? ''))
  )
    report(path, 'missing public form access key');
  if (!inputs.some((input) => input.name === 'email' && input.type === 'email'))
    report(path, 'missing visitor email field');
  if (!html.includes('id="contact-status"') || !html.includes('mailto:hi@tokendance.ai'))
    report(path, 'missing submission feedback or direct email fallback');
  if (/Open draft in email app|生成邮件草稿|agioracle@gmail.com/.test(html))
    report(path, 'retired contact behavior or private delivery address is published');
}
const headers = await readFile(new URL('_headers', dist), 'utf8');
if (
  !headers.includes("connect-src 'self' https://api.web3forms.com;") ||
  !headers.includes('form-action https://api.web3forms.com;')
)
  report('_headers', 'CSP must allow the Web3Forms submission endpoint');
if (!robots.includes(`Sitemap: ${origin}/sitemap-index.xml`))
  report('robots.txt', 'missing canonical sitemap');
await access(new URL('social-preview.png', dist));
await readFile(new URL('llms.txt', dist), 'utf8');
const summary = {
  pages: pages.size,
  indexablePages: expected.length,
  checkedInternalReferences: linkCount,
  externalLinks: [...external],
  paths: [...pages.keys()],
  errors: failures,
};
await (
  await import('node:fs/promises')
).writeFile(
  new URL('../.astro/site-audit.json', import.meta.url),
  JSON.stringify(summary, null, 2) + '\n'
);
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(
  `Verified ${pages.size} HTML pages, ${expected.length} sitemap URLs, ${linkCount} internal references, reciprocal language links, article metadata, JSON-LD, and both RSS feeds.`
);
console.log(`External links to check on production: ${[...external].join(', ')}`);
