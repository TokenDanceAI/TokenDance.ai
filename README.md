# TokenDance.ai

Official bilingual website for TokenDance, an AI FDE company focused on private LLM deployment and optimization, and the development, deployment, and application of AI agents.

Built from the MIT-licensed Astro SEO Theme. The implementation follows the same customization approach as CiteVra: shared localized content, bespoke brand components, lightweight interactions, and static SEO metadata. No starter testimonials, pricing, login flows, or customer case studies are published.

## Development

Node.js >=22.12.0.

```sh
npm ci
npm run dev -- --background
npm run check
npm run build
npm run verify
npm run test:content
```

Use `npx astro dev status`, `npx astro dev logs`, and `npx astro dev stop` to manage the development server.

## Content and design

- `src/data/site.ts`: shared English and Chinese homepage copy, contact email.
- `src/components/site/`: reusable website components and localized inner pages.
- `src/styles/site.css`: responsive design and reduced-motion support.
- `src/layouts/SiteLayout.astro`: canonical URLs, language alternates, Open Graph, organization schema.
- `public/_headers`: Cloudflare response headers and asset caching.
- `public/_redirects`: redirects from retired template routes.
- `public/llms.txt`, `public/robots.txt`: crawler-facing information.
- `docs/design.md`: design and editorial decisions.
- `docs/content.md`: publishing blog posts, case studies, and translations.
- `docs/acceptance.md`: acceptance scope and verified fixes.

English uses `/`; Simplified Chinese uses `/zh/`. Each language has Home, About, Contact, Website privacy, Blog, and Case studies. Blog and case-study articles use Markdown/MDX content collections, with author profiles, tags, optional cover images, related articles, a table of contents, and translated counterparts. Each blog has its own RSS feed. The contact form submits in place through Web3Forms. Public email is `hi@tokendance.ai`, forwarded to the receiving mailbox by Cloudflare Email Routing. See `docs/contact.md` for configuration and verification. No analytics is configured.

The 1200×630 PNG sharing images `public/social-preview-en.png` and `public/social-preview-zh.png` are committed and selected by page language. Regenerate with `npm run social:generate` after editing `scripts/social-preview.mjs` (requires Arial and a Simplified Chinese font, such as macOS Heiti SC). Deployment uses the committed images and does not need these fonts. Paths and alternative text live in `src/data/social.ts`. The old `public/social-preview.png` remains available for existing shared links. `npm run verify` checks image files against their declared dimensions and MIME types, locale selection, and consistency between Open Graph, Twitter Cards, and article JSON-LD.

## Cloudflare Pages

Production domain: `https://tokendance.ai`.

Cloudflare Pages project `tokendance` uses Git integration for `TokenDanceAI/TokenDance.ai`, branch `main`, root `/`, build command `npm run check && npm run build && npm run verify`, output directory `dist`, and `NODE_VERSION=22.16.0`. The live Pages hostname is https://tokendance-ajo.pages.dev/. Current domain binding and DNS migration status are recorded in `docs/deployment.md`.

For subsequent changes, run `npm run check && npm run build && npm run verify`, then push to `main`. Cloudflare builds and publishes the same repository commit.
