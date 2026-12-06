# TokenDance website acceptance

Date: 2026-12-06 (Asia/Shanghai).

This records the blog/case-study release. The contact form was subsequently upgraded to Web3Forms; see [the contact configuration](./contact.md) for its current behavior and delivery verification.

## English and Chinese pages

Scope: both homepages, About, Contact, Privacy, Blog lists, two blog articles, Case studies lists, and the knowledge assistant reference design: 18 public HTML pages, plus the noindex 404 page.

Restored Markdown/MDX content collections, author profiles, optional cover images, tags and search, localized lists/details, article contents, related articles, case results/testimonials fields, and two blog RSS feeds. Seed content includes two original bilingual articles and one bilingual reference design, explicitly labeled as illustrative.

## Mobile and desktop

Checked all 18 pages at 320, 390, 768, 820, 1024, and 1440 CSS pixels. Initial checks found 4px horizontal overflow on the English homepage and About page at 320px. Fixed grid children minimum sizing and narrow-screen headings; all 108 page/width combinations then passed without overflow, broken images, or header overlap. Enlarged the language target and footer links. Mobile navigation now closes on selection, outside click, and Escape.

## SEO

The build audit derives indexable URLs from generated pages rather than assuming eight pages. It checks canonical URLs, titles/descriptions, page language, reciprocal hreflang, social metadata/images, JSON-LD, article and breadcrumb metadata, sitemap membership, RSS membership, and robots.txt. Fixed the WebSite schema URL to remain the site root, added article metadata, and corrected the 404 canonical. The first deployed SEO lint caught a 71-character case-study title; added a separate short SEO title without changing the visible headline. Expanded short Chinese descriptions and now enforce title/description lengths locally.

Eight publication unit tests and real-build fixtures check drafts, future dates, noindex articles, untranslated articles, duplicate translation keys, nested/non-ASCII slugs, and differently named translated counterparts. Draft/future fixtures produce no route; noindex fixtures are absent from lists, RSS, sitemap, and hreflang.

## Links and interactions

Removed legacy redirects that intercepted `/blog/*` and `/case-studies/*`. The generated-site audit checks relative and absolute internal links, assets, fragment targets, and translated counterparts. The final build checked 658 internal references across 19 HTML files, including the noindex 404 page. It checks all sitemap and RSS destinations and rejects redirects that mask content routes.

Browser checks include filtering and empty-state recovery, article language switching, contents links, homepage application selection and FAQs, mobile menu keyboard behavior, and empty/whitespace contact form validation. Public contact links use Cloudflare’s documented `email_off` markup so direct email links also work without a decoding script; this does not change the zone-wide setting. The contact form intentionally opens a local email draft and has no submission backend; acceptance does not send email.

## Deployment

Cloudflare Pages remains connected to `TokenDanceAI/TokenDance.ai`, production branch `main`. The build command stays `npm run check && npm run build && npm run verify`; verification now includes the publication tests and expanded generated-site audit. Final production HTTP/TLS, redirect, and deployment-check results are recorded with the release verification.

## Release verification

Verified the deployed website for source commit `af42849b3c485111312548a1307f29e2b2e13b55`. Cloudflare deployment: `e5054e75-dc04-4233-96c4-24166552ac09`.

- [GitHub build](https://github.com/TokenDanceAI/TokenDance.ai/actions/runs/47636330943/job/146040254121): success, including the real content-publication fixtures.
- [SEO lint](https://github.com/TokenDanceAI/TokenDance.ai/actions/runs/47636330857/job/146040253728): success.
- Cloudflare Pages automatic deployment: success.
- Repeated all 108 page/width checks on the formal HTTPS domain: zero overflow, broken images, or desktop navigation overlap. Also verified actual viewport sizes.
- Live filtering, empty-state recovery, topic selection, article translation, mobile navigation, and contents anchors worked; no browser console errors were recorded.
- 44 network checks: 37 HTTP 200 responses, two expected HTTP 301 redirects, two expected HTTP 308 trailing-slash redirects, and three correct HTTP 404 responses. HTTPS certificate validation succeeded for every HTTPS request.
- The 39 generated-response comparisons matched the local build after removing only the documented `email_off` control comments that Cloudflare strips. The comparisons include every public HTML page, RSS feeds, sitemap files, crawler files, assets/fonts, and all three 404 response bodies.
- Unknown root, blog, and Chinese paths return the custom noindex 404 page. `/blog` and `/case-studies` redirect to their own trailing-slash URLs, rather than the homepage. HTTP redirects to HTTPS; `www` remains accessible with the apex as canonical.
- Public email links are present in the raw HTML and are no longer rewritten to script-dependent email-protection URLs. The two external links (GitHub organization and Cloudflare privacy policy) returned HTTP 200 with valid HTTPS.

[Cloudflare documents the per-address email markup](https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/#prevent-cloudflare-from-obfuscating-email). Its removal is an expected CDN transformation, rather than a change to the published article content.

The final documentation-only commit records these results; it does not change website output. Search engine indexing and ranking are outside these technical acceptance checks.
