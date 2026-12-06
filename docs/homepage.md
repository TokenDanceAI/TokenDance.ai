# Homepage refinement — 2026-12-06

## Positioning and content

TokenDance’s core value is “Making AI work inside real organizations”: turning AI models into working business systems. The headline, introduction, hero diagram, footer, and page metadata lead with this outcome. Private LLM deployment and optimization, AI agent development, and integration are specific skills and services used to deliver it. They belong in the supporting services section, rather than replacing the company’s broader value proposition.

The core positioning connects AI FDE, enterprise AI / 企业 AI 应用, and working business systems / 可用的业务系统. Supporting service content retains relevant terms naturally: private LLM deployment / 大模型私有化部署, inference optimization / 推理优化, AI agent development / AI 智能体开发, and enterprise knowledge and RAG / 企业知识库与 RAG. These are a content vocabulary, not claims of measured search demand or guaranteed rankings.

Chinese copy uses direct expressions such as “让 AI 真正用起来，把模型变成业务系统” and “先把需求讲清楚”. The FDE section explains the delivery model without translating “forward-deployed” literally. Application examples remain reference designs with no invented customer results.

## Design

Retain the graphite, off-white, and lime brand colors. Replace dense diagram microcopy and decorative service illustrations with a readable architecture diagram and three editorial capability rows. Use larger type and fewer competing labels. Desktop uses two columns; mobile places the narrative before the diagram. Application selectors and native FAQ disclosures remain keyboard operable.

## SEO

Both localized homepages have descriptive titles, descriptions, a single main heading, reciprocal language links, and canonical URLs. Service and FAQ structured data describe the same content as the page. Relevant links connect the homepage with the private-deployment guide, AI FDE article, knowledge-assistant reference design, and contact form. `llms.txt` uses the same positioning. No keyword meta tag, invented metrics, or ranking promise is added.

Guidance consulted: [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) and [title-link guidance](https://developers.google.com/search/docs/appearance/title-link).

## Initial layout validation

- Astro check: 43 files, zero errors, warnings, or hints; production build succeeds.
- Existing 14 contact/publishing tests pass. Generated-site audit covers 19 HTML pages, 18 indexable URLs, reciprocal languages, internal links/assets/anchors, structured data, and both RSS feeds.
- Both homepages checked in Chrome at 320, 390, 768, 820, 1024, and 1440px: one h1 each, no horizontal overflow, no broken images.
- All 18 public localized pages checked at 390px: no horizontal overflow or broken images.
- Workflow selection verified by click, Enter, and Space in both languages. FAQ, section navigation, contact-form navigation, mobile menu/Escape, and language switching verified. No new form submissions were sent.
- Main-content leaf text below 16px: 64–65 elements before, zero after at both 390 and 1440px. This measure excludes the shared header/footer and closed or hidden content; FAQ answers are 17–18px too.
- At 1440px, main content height falls from 4,973 to 3,889px in English and 4,894 to 3,587px in Chinese. At 390px it falls from 6,474 to 5,812px and 5,815 to 5,056px respectively, despite larger supporting text.

Production delivery uses the existing GitHub `main` → Cloudflare Pages integration.

## Positioning follow-up

The brand promise now leads the English and Chinese homepages, with service terms retained in the supporting section and metadata. Navigation labels read “Services” / “专业服务”; the hero diagram presents models plus business context leading to working business systems. About-page copy follows the same value-first hierarchy.

The revised home and About pages were checked in both languages at 320, 390, 768, 820, 1024, and 1440px: no horizontal overflow, one h1 per page, and no broken images. Service-section navigation works and the browser reports no console errors. Astro check, the production build, 14 tests, and the generated-site SEO/link audit pass.
