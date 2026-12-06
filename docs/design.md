# TokenDance website

The existing Astro SEO Theme is retained. CiteVra’s customization informed the separation of shared locale copy, site components, a purpose-built homepage illustration, and canonical/hreflang metadata. TokenDance has its own positioning and visual identity.

## Direction

Graphite #171c19, off-white #f8f9f6, and green #beed7d. Self-hosted Inter, system Chinese fonts. Restrained motion, with a reduced-motion fallback. SVG and CSS diagrams explain actual system relationships; no stock photography or external runtime services.

## Content

English at `/`, Simplified Chinese at `/zh/`. Each locale has Home, About, Contact, Website privacy, Blog, and Case studies. Content pages share the same brand system, with readable article widths and a sticky desktop table of contents that becomes an inline disclosure on mobile. Application examples are labeled illustrative. No customer counts, invented results, testimonials, fixed pricing, or unimplemented account flows.

Copy lives in `src/data/site.ts`; shared page components in `src/components/site/`; styles in `src/styles/site.css`. The public contact email is `hi@tokendance.ai`.

The contact form submits through Web3Forms and shows localized sending, success, and failure states. Navigation, FAQ, and workflow selection are keyboard operable. No analytics is configured; Web3Forms handles submission records as described in the privacy notice.
