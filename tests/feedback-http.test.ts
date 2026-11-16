import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateFeedback } from '../src/lib/feedback';
import { checkOrigin, HttpError, rateLimit, readJson } from '../src/lib/http';
import { POST } from '../src/app/api/send-feedback/route';

const feedback = { name: ' Parent ', email: 'parent@example.test', subject: 'Course question', message: 'Please share details.', rating: 4 };

test('feedback validation trims fields and rejects injection, oversized fields and invalid ratings', () => {
  assert.equal(validateFeedback(feedback).name, 'Parent');
  for (const invalid of [null, {}, { ...feedback, email: 'invalid' }, { ...feedback, subject: 'Subject\r\nBcc: other@example.test' }, { ...feedback, name: '  ' },
    { ...feedback, message: 'x'.repeat(5001) }, { ...feedback, rating: 6 }, { ...feedback, rating: -1 }, { ...feedback, rating: 2.5 }]) assert.throws(() => validateFeedback(invalid));
  assert.equal(validateFeedback({ ...feedback, rating: 0 }).rating, 0);
});

test('request parser bounds streamed bodies and reports malformed JSON', async () => {
  assert.deepEqual(await readJson(new Request('http://localhost', { method: 'POST', body: '{"ok":true}' })), { ok: true });
  await assert.rejects(readJson(new Request('http://localhost', { method: 'POST', body: 'not-json' })), { status: 400 });
  await assert.rejects(readJson(new Request('http://localhost', { method: 'POST', body: JSON.stringify('é'.repeat(10)) }), 10), { status: 413 });
});

test('origin and request limits reject abuse and reset after the time window', context => {
  assert.doesNotThrow(() => checkOrigin(new Request('http://localhost:3100/api', { headers: { host: '127.0.0.1:3100', origin: 'http://127.0.0.1:3100' } })));
  assert.throws(() => checkOrigin(new Request('http://localhost', { headers: { origin: 'https://other.example' } })), { status: 403 });
  const key = 'unit-test-limiter';
  const now = Date.now();
  rateLimit(key, 1, 1000);
  assert.throws(() => rateLimit(key, 1, 1000), HttpError);
  context.mock.method(Date, 'now', () => now + 1001);
  assert.doesNotThrow(() => rateLimit(key, 1, 1000));
});

test('feedback never claims success when SMTP is not configured', async () => {
  const original = process.env.SMTP_HOST;
  delete process.env.SMTP_HOST;
  try {
    const response = await POST(new Request('http://localhost/api/send-feedback', { method: 'POST', body: JSON.stringify(feedback) }));
    assert.equal(response.status, 503);
    assert.match((await response.json()).message, /not configured/);
  } finally { if (original !== undefined) process.env.SMTP_HOST = original; }
});
