# TokenDance website

The existing Astro SEO Theme is retained. CiteVra’s customization informed the separation of shared locale copy, site components, a purpose-built homepage illustration, and canonical/hreflang metadata. TokenDance has its own positioning and visual identity.

## Direction

Graphite #171c19, off-white #f8f9f6, and green #beed7d. Self-hosted Inter, system Chinese fonts. Restrained motion, with a reduced-motion fallback. SVG and CSS diagrams explain actual system relationships; no stock photography or external runtime services.

## Content

English at `/`, Simplified Chinese at `/zh/`. Each locale has Home, About, Contact, Website privacy, Blog, and Case studies. Content pages share the same brand system, with readable article widths and a sticky desktop table of contents that becomes an inline disclosure on mobile. Application examples are labeled illustrative. No customer counts, invented results, testimonials, fixed pricing, or unimplemented account flows.

Copy lives in `src/data/site.ts`; shared page components in `src/components/site/`; shared styles in `src/styles/site.css`, with homepage-specific styles in `src/styles/home.css`. The public contact email is `hi@tokendance.ai`.

The homepage leads with TokenDance’s core value: making AI work inside real organizations by turning AI models into working business systems. Private LLM deployment, model optimization, and AI agent development are specific skills and services supporting that value. Service details follow the brand promise, then reference workflows, FDE delivery, buyer questions, and a contact invitation. The hero diagram connects models and business context to a usable business system. Body copy is 17–18px; supporting homepage labels and links are at least 16px. Chinese copy is written for Chinese readers instead of following English sentence structures. See `docs/homepage.md` for the content direction and validation.

The contact form submits through Web3Forms and shows localized sending, success, and failure states. Navigation, FAQ, and workflow selection are keyboard operable. No analytics is configured; Web3Forms handles submission records as described in the privacy notice.
