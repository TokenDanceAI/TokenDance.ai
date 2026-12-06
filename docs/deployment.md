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

## Custom domains and authoritative DNS

The user approved moving authoritative DNS from GoDaddy to Cloudflare Free DNS. Registration remains at GoDaddy. The full GoDaddy zone was inspected: seven application records plus the provider's two NS records and SOA. It matched Cloudflare's import; no MX or additional custom subdomain records were present. DNSSEC was not enabled at GoDaddy.

GoDaddy now shows these custom nameservers, and a direct query to the `.ai` registry confirms the same delegation:

- `julissa.ns.cloudflare.com`
- `noel.ns.cloudflare.com`

Cloudflare confirms that the zone is active. The four former GitHub Pages apex A records were replaced through the Pages custom-domain workflow. Current application records:

| Type  | Name           | Content                                                                       | Proxy    |
| ----- | -------------- | ----------------------------------------------------------------------------- | -------- |
| CNAME | @              | tokendance-ajo.pages.dev                                                      | Proxied  |
| CNAME | www            | tokendance-ajo.pages.dev                                                      | Proxied  |
| CNAME | _domainconnect | _domainconnect.gd.domaincontrol.com                                           | DNS only |
| TXT   | _dmarc         | v=DMARC1; p=reject; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net; | DNS only |

The auxiliary Domain Connect and DMARC values are preserved. Email Routing was subsequently enabled for `hi@tokendance.ai`; the added MX/SPF/DKIM records and current contact-form delivery path are documented in [contact.md](./contact.md). The apex is the canonical hostname; the existing `www` entry remains a working access path.

## Production verification

Verified on 2026-12-06:

- Root `https://tokendance.ai/` serves the new TokenDance AI FDE homepage, HTTP 200, with successful TLS certificate validation (`ssl_verify_result=0`).
- `https://www.tokendance.ai/` returns HTTP 200 with successful TLS validation.
- `http://tokendance.ai/` returns HTTP 301 to `https://tokendance.ai/`.
- Browser checks on the formal domain confirmed English-to-Chinese navigation, `zh-Hans`, no horizontal overflow at the checked desktop viewport, working application selection, and no console errors.
- The production canonical points to `https://tokendance.ai/`. CSP, frame denial, and MIME-sniffing protection are present.
- GitHub push `2101622dffad0e93341d3f2170dfaea53d025090` automatically produced Cloudflare deployment `18ea3e3d-879e-432f-9ae7-e091a5274b39`, verifying the ongoing push-to-deploy path after initial setup.

Final Cloudflare Pages verification: both `tokendance.ai` and `www.tokendance.ai` show **Active** and **SSL enabled**. All eight public localized HTML pages, robots.txt, both sitemap files, the sharing image, and llms.txt returned HTTP 200 with successful TLS verification; an unknown route returned HTTP 404 with successful TLS verification.
