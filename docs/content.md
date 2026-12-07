# Publishing content

Blog and Case studies retain the original Astro template's Markdown/MDX collections and follow CiteVra's localized list/detail routing. They use TokenDance's own components and content. No template customers, testimonials, or performance numbers are published.

## Editorial positioning

Keep three levels distinct in both languages:

- **Core value:** Making AI work inside real organizations; turning AI models into working business systems. Chinese: “让 AI 真正用起来，把模型变成可用的业务系统。”
- **Delivery approach:** AI FDE / forward-deployed engineering. Work alongside the customer's team from defining the task and pilot through integration, evaluation, rollout, handover, and everyday use.
- **Specific services:** private LLM deployment and optimization, AI agent development, data and tool integration, evaluation, and operations. Select these around the business need.

Company introductions and author bios lead with the value. Explain FDE as a delivery approach. Technical guides and reference designs may focus on a particular service while showing its role in a usable business system; they do not need to repeat the full company introduction.

Write Chinese for Chinese readers. Use “AI 智能体”, “业务流程”, “日常使用”, and “运维责任” where appropriate. Keep the term AI FDE with a plain-language explanation rather than translating it as “前沿部署工程”. Describe adoption as whether a team actually uses the system, rather than “团队采用”. Keep technical terms when they clarify the task, not as literal translations in headings or calls to action.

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

Optional fields: `seoTitle` (at most 47 characters, leaving room for the brand suffix), `updatedDate`, `heroImage` (relative image path), `heroAlt` (required with a cover), `noindex`. The cover is optimized by Astro and used in social metadata, including its actual dimensions and format. Without a cover, the English or Chinese brand sharing image is selected by the article language. Open Graph, Twitter Cards, and article JSON-LD use the same image. Use real, licensed images and accurate alternative text.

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
