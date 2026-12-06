// Web3Forms identifies this as a public, client-side form key.
// Recipient addresses are configured in its dashboard, never in the browser payload.
export const contactEndpoint = 'https://api.web3forms.com/submit';
export const contactAccessKey = '92160383-bb7d-442e-937c-f8e5b7f348f2';
export type ContactField = 'name' | 'email' | 'organization' | 'message';
export type ContactValues = Record<ContactField, string>;

export function validateContact(
  data: FormData
): { valid: true; values: ContactValues } | { valid: false; field: ContactField } {
  const values = Object.fromEntries(
    ['name', 'email', 'organization', 'message'].map((field) => [
      field,
      String(data.get(field) ?? '').trim(),
    ])
  ) as ContactValues;
  for (const field of ['name', 'email', 'message'] as const) {
    if (!values[field]) return { valid: false, field };
  }
  if (!/^[^\s@]+@[^\s@]+$/.test(values.email)) return { valid: false, field: 'email' };
  for (const [field, limit] of [
    ['name', 120],
    ['email', 254],
    ['organization', 200],
    ['message', 5000],
  ] as const) {
    if (values[field].length > limit) return { valid: false, field };
  }
  return { valid: true, values };
}

export function contactPayload(values: ContactValues, locale: 'en' | 'zh') {
  const payload = new FormData();
  for (const [field, value] of Object.entries(values)) payload.set(field, value);
  payload.set('access_key', contactAccessKey);
  payload.set('subject', locale === 'zh' ? 'TokenDance 官网咨询' : 'TokenDance — Website inquiry');
  payload.set('from_name', 'TokenDance Website');
  payload.set('language', locale === 'zh' ? 'zh-Hans' : 'en');
  payload.set('source', `https://tokendance.ai/${locale === 'zh' ? 'zh/' : ''}contact/`);
  return payload;
}

export async function submitContact(payload: FormData, request: typeof fetch = fetch) {
  try {
    const response = await request(contactEndpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: payload,
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) return false;
    const result: unknown = await response.json();
    return !!result && typeof result === 'object' && 'success' in result && result.success === true;
  } catch {
    return false;
  }
}
