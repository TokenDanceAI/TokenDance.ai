# Bilingual copy review — 2026-12-06

## Scope and positioning

Reviewed the 18 public English/Chinese pages, the shared 404 page, navigation, footer, SEO/social metadata, article author profiles, RSS copy, and `llms.txt` against the user's positioning: making AI work inside real organizations by turning models into working business systems.

The copy distinguishes the core value, the AI FDE delivery approach, and the services used to deliver it. Technical articles retain their specific subjects. No customer names, metrics, testimonials, or new service guarantees were invented.

## Findings and changes

- Blog index and author bios led with private models and agents. They now introduce the broader business-system goal.
- About copy placed a service list under a delivery heading. It now explains FDE and its project stages before a separate services heading.
- Contact metadata led with services. It now starts with the business problem and a useful system, followed by scoping and service selection. Chinese field labels use “公司或团队”.
- The FDE article mixed company purpose, delivery method, and services. Both languages now explain each level. The Chinese article was rewritten around actual tasks, permissions, evaluation, and everyday use.
- Chinese content retained literal phrases including “前沿部署工程”, “被团队采用”, “运行信号”, and “带着工作负载和约束联系我们”. These were replaced with explanations and natural task-oriented language.
- Private-deployment guides explain that deployment is an architectural choice within a larger business system. The knowledge-assistant reference design connects its technical choices with pilot evaluation and team handover.
- Reference designs remain explicitly labeled. Hypothetical team labels and Chinese descriptions were clarified.
- Privacy copy uses the same form-field names and distinguishes Web3Forms form delivery from Cloudflare forwarding of mail sent to the public address. Processing configuration and retention are unchanged.
- Social-image alternative text is localized. The shared 404 now offers English and Chinese home links. RSS automatically uses the revised localized listing and article descriptions.
- Publishing guidance documents the hierarchy and language conventions for future content.

## Validation

- Astro check: 43 files, zero errors, warnings, or hints. Production build and all 14 existing contact/publishing tests pass.
- Generated-site audit: 19 HTML pages, 18 sitemap URLs, 671 internal references, canonical and reciprocal language links, JSON-LD, and both RSS feeds pass.
- Chrome checks: 19 pages × six widths (320, 390, 768, 820, 1024, 1440px), 114 combinations, no horizontal overflow or broken images, one h1 per page, and no retired literal Chinese phrases in the rendered main content.
- Verified English/Chinese blog search, topic filters, reset, Chinese case-search empty state/reset, article TOC navigation, translated article switching, illustrative labels, and both 404 home links. Contact form remains enabled and targets Web3Forms; no new submissions were sent. No browser console errors observed.

Production delivery uses the existing GitHub `main` → Cloudflare Pages integration.
