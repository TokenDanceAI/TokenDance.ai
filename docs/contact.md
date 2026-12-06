# Contact form and email routing

Updated 2026-12-06 (Asia/Shanghai). This replaces the original local email-draft contact flow.

## Delivery path

- Form submissions: `Contact page → Web3Forms → agioracle@gmail.com`.
- Direct email: `hi@tokendance.ai → Cloudflare Email Routing → agioracle@gmail.com`.

Public pages, footer, organization schema, and llms.txt use `hi@tokendance.ai`. The personal receiving address is configured in the mail services, not in the public form payload.

## Web3Forms

- Account: existing Agi account, with the CiteVra form left intact.
- Form: **TokenDance**.
- Website: `https://tokendance.ai/contact/`; both contact languages share this form.
- Public form ID/access key: `92160383-bb7d-442e-937c-f8e5b7f348f2`.
- [Form settings](https://app.web3forms.com/forms/92160383-bb7d-442e-937c-f8e5b7f348f2/settings).
- Final notification recipient: the existing verified primary address `agioracle@gmail.com`, confirmed after saving and reloading settings. The public alias `hi@tokendance.ai` is also linked and verified.
- Sender label: TokenDance Website; localized subjects identify TokenDance inquiries.
- Advanced Spam Filter: enabled; protection level Basic. No paid features or CAPTCHA changes were enabled.
- Submission retention: current provider configuration, up to three years. Disclosed in both privacy pages.

Web3Forms explicitly labels this access key as public and suitable for client code. It is kept in `src/lib/contact.ts`; it is not an administrative API key. The recipient is controlled by the dashboard. Submitting an `email` field sets the notification's Reply-To to the visitor, per the provider's documented behavior.

## Cloudflare Email Routing

Domain `tokendance.ai` is onboarded. New records added by the service:

| Type | Name                | Value                                      | Priority |
| ---- | ------------------- | ------------------------------------------ | -------- |
| MX   | @                   | route1.mx.cloudflare.net                   | 96       |
| MX   | @                   | route2.mx.cloudflare.net                   | 55       |
| MX   | @                   | route3.mx.cloudflare.net                   | 41       |
| TXT  | @                   | v=spf1 include:_spf.mx.cloudflare.net ~all | —        |
| TXT  | cf2024-1._domainkey | Provider-generated DKIM public key         | —        |

The existing website records, Domain Connect, and DMARC record were not replaced. Routing rule `hi@tokendance.ai` forwards to the existing verified destination `agioracle@gmail.com`; its status is Active. Catch-all remains disabled. This configures incoming delivery, not Gmail Send-As or an outbound SMTP identity.

The Web3Forms address-verification email arrived at Gmail through Cloudflare. Its headers identify `hi@tokendance.ai` as the original recipient and `agioracle@gmail.com` as the forwarding destination; SPF, DKIM, and DMARC passed. The linked address was then verified successfully in Web3Forms.

## Website behavior and checks

Both languages collect name, email, optional organization, and message. They validate required fields and lengths, preserve message line breaks, and submit without leaving the page. The fieldset is disabled during transmission to prevent duplicate clicks. Only an HTTP success with JSON `success: true` clears the form. Failure, invalid JSON, network errors, and timeout retain the content and show a localized error; no automatic retry is performed. The request timeout is 20 seconds.

The form uses the provider's basic server-side spam filtering and an optional hidden bot field. No third-party CAPTCHA script is loaded. Without JavaScript, visitors can use the direct email link. The privacy notice explains provider processing and retention before submission.

The CSP allows connections and form submissions to `https://api.web3forms.com` while retaining the existing other directives. `npm run verify` now checks both generated contact forms, their public key and email field, direct email fallback, and the CSP. Six contact unit tests cover validation, payload localization, response contracts, malformed responses, network failures, and timeouts; eight publication tests remain in place.

Local checks passed: Astro reports zero errors, warnings, and hints; 14 unit tests passed; the generated-site audit checked 19 HTML files and 660 internal references. Browser checks covered both home/contact/privacy variants at 320, 390, 768, 820, 1024, and 1440 CSS pixels (36 combinations), with no overflow and the new public email throughout. Empty, malformed-email, and whitespace-only validation worked without a submission. No browser console errors were recorded. The provider privacy link was verified in Chrome.

Public DNS checks confirmed all three MX records and the SPF record; the original DMARC value remains unchanged. ## Production verification

Source commit: `7b587266b393337df2ce58931445bda4555f80f8`. Cloudflare deployment `51c48d71-7483-40cd-9117-06f39ee2be31` completed successfully, as did [build and tests](https://github.com/TokenDanceAI/TokenDance.ai/actions/runs/47640291816/job/146052890816) and [SEO lint](https://github.com/TokenDanceAI/TokenDance.ai/actions/runs/47640291806/job/146052890797).

Both live contact pages returned HTTP 200 with valid HTTPS. Their response bodies matched the local build after Cloudflare removed only the email-control comments. The live CSP permits the form endpoint, and neither public page contains the personal delivery address.

On the formal domain, both English and Chinese submissions showed the sending state with disabled controls, then a localized success message with cleared fields and re-enabled controls. The Chinese flow was tested at 390px with zero horizontal overflow. No browser console errors were recorded.

The first two submissions were accepted into Web3Forms' normal Inbox, but notifications addressed to the new alias did not appear in Gmail or Cloudflare's incoming log during the check. The final Web3Forms recipient was therefore changed to the user's requested actual Gmail inbox. The public alias and its independently verified Cloudflare forwarding rule remain intact. No vendor support request or additional paid service was used.

The two final delivery checks both arrived in Gmail Inbox:

| Check marker                 | Subject                      | Received (Asia/Shanghai) | Result   |
| ---------------------------- | ---------------------------- | ------------------------ | -------- |
| TD-CONTACT-DIRECT-EN-7B58726 | TokenDance — Website inquiry | 2026-12-06 19:00:39      | Received |
| TD-CONTACT-DIRECT-ZH-7B58726 | TokenDance 官网咨询          | 2026-12-06 19:00:57      | Received |

Read the delivered messages to confirm the marker, original localized source URL, recipient `agioracle@gmail.com`, and Reply-To matching the submitted email (`hi@tokendance.ai` in these tests). DKIM and DMARC passed for both notifications. These checks establish actual inbox receipt, in addition to successful API responses.

Four clearly labeled, authorized test submissions were made in total; no customer messages were sent or altered. The final documentation-only commit records the result without changing website output.
