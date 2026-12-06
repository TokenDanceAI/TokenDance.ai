# Publishing content

Blog and Case studies retain the original Astro template's Markdown/MDX collections and follow CiteVra's localized list/detail routing. They use TokenDance's own components and content. No template customers, testimonials, or performance numbers are published.

## Add a post

Add a `.md` or `.mdx` file under `src/content/blog/en/` or `src/content/blog/zh/`. Nested folders are supported. A file such as `en/model-guide.md` publishes at `/blog/model-guide/`; its Chinese counterpart publishes under `/zh/blog/`.

```yaml
---
title: A descriptive article title
description: An accurate search description between 50 and 160 characters.
pubDate: 2026-12-06
translationKey: model-guide
author: tokendance
tags: [Private LLMs, Evaluation]
draft: true
---
```

Write the body below the frontmatter. Use `##` and `###` headings for the automatic table of contents; the layout supplies the only H1. Markdown tables, code blocks, images, links, and MDX are supported.

Optional fields: `seoTitle` (at most 47 characters, leaving room for the brand suffix), `updatedDate`, `heroImage` (relative image path), `heroAlt` (required with a cover), `noindex`. The cover is optimized by Astro and used in social metadata. Without a cover, the brand sharing image is used. Use real, licensed images and accurate alternative text.

Author profiles live in `src/content/authors/*.json`. `author` can match a profile's ID or name. Profiles support name, Person/Organization type, role, bilingual bio, avatar, credentials, and website/GitHub/LinkedIn links. A plain author name with `authorType: Person` also works without a profile. TokenDance's default profile is an organization, not an invented individual.

## Add a case study

Use the same frontmatter in `src/content/case-studies/en/` or `zh/`, plus `client`, `industry`, and `illustrative`. Set `illustrative: true` for a reference design; a visible disclaimer appears on its list and detail pages.

Real case studies may also supply:

- `results`: a list of `metric`, `value`, and optional `description`.
- `testimonial`: `quote`, `author`, and `role`.

Publish customer identities, quotes, and measured results only when they are accurate and approved for publication. Keep illustrative reference designs clearly separated from customer delivery claims. The initial knowledge assistant example is explicitly illustrative.

## Translation and publication rules

Use the same `translationKey` in both languages, even if filenames differ. Without a key, matching slugs are paired. Duplicate keys within one language fail the build. The language switch opens the actual translated article. If no translation exists, it opens the other language's collection list, and no fictitious translated article is included in hreflang.

`draft: true` and future `pubDate` entries generate no public route, list entry, RSS item, or sitemap entry. Future publication requires a new build after that date; this static site does not schedule builds automatically. Dates use UTC; use an explicit ISO timestamp if a particular publication time matters.

`noindex: true` retains a direct article URL, excludes it from lists/RSS/sitemap, and omits hreflang. This is a crawler directive, not access control. Keep confidential content out of the repository.

English RSS is `/rss.xml`; Chinese RSS is `/zh/rss.xml`. Case studies are included in the sitemap, while the RSS feeds contain blog articles.

## Verify and deploy

```sh
npm run check
npm run build
npm run verify
npm run test:content
```

`verify` includes unit tests plus a complete generated-site audit. `test:content` builds temporary draft, future, noindex, untranslated, and differently named translated fixtures, checks their real output, removes the fixtures, and rebuilds the production output. GitHub CI runs this integration test. Cloudflare continues to run `check`, `build`, and `verify` on every push to `main`.

Review the local output, commit the content, and push to `main`. Cloudflare Pages automatically builds and publishes it. Do not add content-route redirects to `public/_redirects`: they can intercept the restored pages.
