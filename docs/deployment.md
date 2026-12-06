# Production deployment

Updated 2026-12-06 (Asia/Shanghai).

## GitHub → Cloudflare Pages

- Repository: https://github.com/TokenDanceAI/TokenDance.ai
- Production branch: `main`
- Cloudflare account: Agi
- Pages project: `tokendance`
- Live Pages hostname: https://tokendance-ajo.pages.dev/
- Initial deployed commit: `95a0ec4c1fdb7fa1a36114d85b19c393a80da9ce`
- Initial deployment ID: `6ca9f11f-6280-4102-ac35-ff0f984856b3`
- GitHub automatic deployments: enabled.
- Root: repository root
- Build command: `npm run check && npm run build && npm run verify`
- Output: `dist`
- Build environment: `NODE_VERSION=22.16.0`
- Cloudflare GitHub app access: only `TokenDanceAI/TokenDance.ai`, confirmed by the user.

The initial Cloudflare build completed successfully and the hosted homepage was visually verified. Type checking reported zero errors, warnings, and hints. Site verification checks nine HTML files, internal links/assets, anchors, metadata, structured data, and the eight-page sitemap.

## Custom domain migration — awaiting registrar sign-in

The user explicitly approved moving authoritative DNS for `tokendance.ai` from GoDaddy to Cloudflare Free DNS. Domain registration stays at GoDaddy.

Cloudflare imported these existing records:

| Type  | Name           | Content                                                                       |
| ----- | -------------- | ----------------------------------------------------------------------------- |
| A     | @              | 185.199.108.153                                                               |
| A     | @              | 185.199.109.153                                                               |
| A     | @              | 185.199.110.153                                                               |
| A     | @              | 185.199.111.153                                                               |
| CNAME | www            | tokendance.ai                                                                 |
| CNAME | _domainconnect | _domainconnect.gd.domaincontrol.com                                           |
| TXT   | _dmarc         | v=DMARC1; p=reject; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net; |

Compare this scan with the complete registrar zone before replacing nameservers; scans can miss custom records. No MX record was found by Cloudflare. Do not infer that the registrar zone has no other records until inspected.

Assigned Cloudflare nameservers:

- `julissa.ns.cloudflare.com`
- `noel.ns.cloudflare.com`

Current GoDaddy nameservers:

- `ns25.domaincontrol.com`
- `ns26.domaincontrol.com`

At the time of this note, GoDaddy requires user sign-in. Nameservers have not been changed. Cloudflare Pages requires the zone transfer to complete before accepting the apex custom domain. The production domain is therefore **not yet bound**.

Remaining work: inspect the registrar zone; preserve additional DNS records; update nameservers; confirm Cloudflare zone activation; associate `tokendance.ai` (and the existing `www` entry as appropriate) with Pages; verify DNS, HTTPS, English/Chinese pages, and redirects. Record the final state here after verification.
