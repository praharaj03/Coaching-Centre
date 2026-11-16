import { afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { authenticate, createSession, verifySession, SESSION_SECONDS } from '../src/lib/session';
import { POST as login } from '../src/app/api/auth/login/route';
import { POST as logout } from '../src/app/api/auth/logout/route';

const environment = { ...process.env };
beforeEach(() => {
  process.env.AUTH_SECRET = 'a-test-only-secret-with-at-least-32-characters';
  process.env.ADMIN_EMAIL = 'admin@example.test';
  process.env.ADMIN_PASSWORD = 'test-admin-password-123';
  process.env.TEACHER_EMAIL = 'teacher@example.test';
  process.env.TEACHER_PASSWORD = 'test-teacher-password-123';
});
afterEach(() => { process.env = { ...environment }; });

test('credentials are verified on the server and preserve the staff role', () => {
  assert.deepEqual(authenticate(' ADMIN@example.test ', 'test-admin-password-123'), { email: 'admin@example.test', role: 'admin' });
  assert.deepEqual(authenticate('teacher@example.test', 'test-teacher-password-123'), { email: 'teacher@example.test', role: 'teacher' });
  assert.equal(authenticate('admin@example.test', 'wrong-password'), null);
  assert.equal(authenticate('unknown@example.test', 'test-admin-password-123'), null);
});

test('signed sessions reject altered roles, invalid signatures and malformed tokens', () => {
  const user = { email: 'teacher@example.test', role: 'teacher' as const };
  const token = createSession(user);
  assert.deepEqual(verifySession(token), user);
  const [payload, signature] = token.split('.');
  const changed = JSON.parse(Buffer.from(payload, 'base64url').toString());
  changed.role = 'admin';
  assert.equal(verifySession(`${Buffer.from(JSON.stringify(changed)).toString('base64url')}.${signature}`), null);
  for (const invalid of [undefined, 'true', `${token}.extra`, `${payload}.invalid`, 'x'.repeat(2049)]) assert.equal(verifySession(invalid), null);
});

test('sessions expire and rotating credentials invalidates existing tokens', context => {
  const user = { email: 'admin@example.test', role: 'admin' as const };
  const token = createSession(user);
  const now = Date.now();
  context.mock.method(Date, 'now', () => now + SESSION_SECONDS * 1000 + 1);
  assert.equal(verifySession(token), null);
  context.mock.restoreAll();
  process.env.ADMIN_PASSWORD = 'another-test-password-123';
  assert.equal(verifySession(token), null);
});

test('missing configuration fails closed without a demo password fallback', () => {
  delete process.env.AUTH_SECRET;
  assert.throws(() => authenticate('admin@example.test', 'admin123'), /not configured/);
  assert.equal(verifySession('untrusted.token'), null);
});

test('login sets a protected cookie and logout clears it', async () => {
  const response = await login(new Request('http://localhost/api/auth/login', {
    method: 'POST', headers: { origin: 'http://localhost', 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@example.test', password: 'test-admin-password-123' }),
  }));
  assert.equal(response.status, 200);
  assert.match(response.headers.get('set-cookie') || '', /HttpOnly/i);
  assert.match(response.headers.get('set-cookie') || '', /SameSite=lax/i);
  assert.equal((await response.json()).user.role, 'admin');
  const cleared = await logout(new Request('http://localhost/api/auth/logout', { method: 'POST' }));
  assert.match(cleared.headers.get('set-cookie') || '', /Max-Age=0/);
});

test('login refuses malformed bodies and cross-origin attempts', async () => {
  const invalid = await login(new Request('http://localhost/api/auth/login', { method: 'POST', body: '{broken' }));
  assert.equal(invalid.status, 400);
  const crossOrigin = await login(new Request('http://localhost/api/auth/login', { method: 'POST', headers: { origin: 'https://untrusted.example' }, body: '{}' }));
  assert.equal(crossOrigin.status, 403);
});
