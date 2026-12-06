import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateContact,
  contactPayload,
  submitContact,
  contactEndpoint,
  contactAccessKey,
  type ContactValues,
} from '../src/lib/contact.ts';
const values: ContactValues = {
  name: 'A visitor',
  email: 'visitor@example.com',
  organization: '',
  message: 'A workflow to discuss.\nA second line.',
};
const form = (fields = values) => {
  const data = new FormData();
  for (const [field, value] of Object.entries(fields)) data.set(field, value);
  return data;
};

test('contact fields are trimmed without losing message line breaks', () => {
  const result = validateContact(
    form({ ...values, name: '  A visitor  ', email: ' visitor@example.com ' })
  );
  assert.deepEqual(result, { valid: true, values });
});
test('blank required fields and invalid email addresses are rejected', () => {
  for (const field of ['name', 'email', 'message'])
    assert.deepEqual(validateContact(form({ ...values, [field]: '   ' })), { valid: false, field });
  assert.deepEqual(validateContact(form({ ...values, email: 'not-an-email' })), {
    valid: false,
    field: 'email',
  });
});
test('contact field limits are enforced before transmission', () => {
  for (const [field, size] of [
    ['name', 121],
    ['organization', 201],
    ['message', 5001],
  ] as const)
    assert.deepEqual(validateContact(form({ ...values, [field]: 'a'.repeat(size) })), {
      valid: false,
      field,
    });
  assert.equal(validateContact(form({ ...values, message: 'a'.repeat(5000) })).valid, true);
});
test('both languages use the TokenDance form with the visitor email as reply-to', () => {
  for (const locale of ['en', 'zh'] as const) {
    const payload = contactPayload(values, locale);
    assert.equal(payload.get('access_key'), contactAccessKey);
    assert.equal(payload.get('email'), values.email);
    assert.equal(payload.get('from_name'), 'TokenDance Website');
    assert.equal(
      payload.get('source'),
      `https://tokendance.ai/${locale === 'zh' ? 'zh/' : ''}contact/`
    );
    assert.match(String(payload.get('subject')), /TokenDance/);
    assert.equal(payload.has('to'), false);
    assert.equal(payload.has('redirect'), false);
  }
});
test('submission requires a successful HTTP response and explicit JSON success', async () => {
  const request: typeof fetch = async (url, options) => {
    assert.equal(url, contactEndpoint);
    assert.equal(options?.method, 'POST');
    assert.ok(options?.body instanceof FormData);
    assert.ok(options?.signal instanceof AbortSignal);
    return Response.json({ success: true });
  };
  assert.equal(await submitContact(contactPayload(values, 'en'), request), true);
  for (const [status, body] of [
    [200, { success: false }],
    [200, { success: 'true' }],
    [200, {}],
    [500, { success: true }],
  ] as const) {
    assert.equal(
      await submitContact(contactPayload(values, 'en'), async () =>
        Response.json(body, { status })
      ),
      false
    );
  }
});
test('invalid JSON, network errors, and timeouts are safe failures without an automatic retry', async () => {
  let calls = 0;
  const failure: typeof fetch = async () => {
    calls++;
    throw new Error('Network failure');
  };
  assert.equal(await submitContact(contactPayload(values, 'en'), failure), false);
  assert.equal(calls, 1);
  assert.equal(
    await submitContact(contactPayload(values, 'en'), async () => new Response('invalid JSON')),
    false
  );
  assert.equal(
    await submitContact(contactPayload(values, 'en'), async () => {
      throw new DOMException('Timed out', 'TimeoutError');
    }),
    false
  );
});
