import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { HttpError } from './http';

export type Role = 'admin' | 'teacher';
export interface StaffUser { email: string; role: Role }
interface Session extends StaffUser { expiresAt: number; fingerprint: string }
export const SESSION_COOKIE = 'ff-session';
export const SESSION_SECONDS = 8 * 60 * 60;

function secret() {
  const value = process.env.AUTH_SECRET;
  if (!value || value.length < 32) throw new HttpError(503, 'Staff login is not configured. Please contact the administrator.');
  return value;
}

function accounts() {
  return (['admin', 'teacher'] as const).flatMap(role => {
    const email = process.env[`${role.toUpperCase()}_EMAIL`]?.trim().toLowerCase();
    const password = process.env[`${role.toUpperCase()}_PASSWORD`];
    return email && password && password.length >= 12 ? [{ email, password, role }] : [];
  });
}

function equal(left: string, right: string) {
  return timingSafeEqual(createHash('sha256').update(left).digest(), createHash('sha256').update(right).digest());
}

export function authenticate(email: string, password: string): StaffUser | null {
  secret();
  const configured = accounts();
  if (!configured.length) throw new HttpError(503, 'Staff login is not configured. Please contact the administrator.');
  const account = configured.find(account => account.email === email.trim().toLowerCase());
  const valid = equal(password, account?.password ?? 'unconfigured-account');
  return account && valid ? { email: account.email, role: account.role } : null;
}

function fingerprint(user: StaffUser) {
  const account = accounts().find(account => account.email === user.email && account.role === user.role);
  return account ? createHmac('sha256', secret()).update(account.password).digest('base64url') : '';
}

export function createSession(user: StaffUser) {
  const payload = Buffer.from(JSON.stringify({ ...user, expiresAt: Date.now() + SESSION_SECONDS * 1000, fingerprint: fingerprint(user) })).toString('base64url');
  return `${payload}.${createHmac('sha256', secret()).update(payload).digest('base64url')}`;
}

export function verifySession(token: string | undefined): StaffUser | null {
  if (!token || token.length > 2048) return null;
  try {
    const [payload, signature, extra] = token.split('.');
    if (!payload || !signature || extra !== undefined) return null;
    const expected = createHmac('sha256', secret()).update(payload).digest('base64url');
    if (!equal(signature, expected)) return null;
    const session: Session = JSON.parse(Buffer.from(payload, 'base64url').toString());
    if (typeof session.email !== 'string' || !['admin', 'teacher'].includes(session.role) ||
        !Number.isFinite(session.expiresAt) || session.expiresAt <= Date.now() ||
        !session.fingerprint || session.fingerprint !== fingerprint(session)) return null;
    return { email: session.email, role: session.role };
  } catch { return null; }
}

export async function getSession() {
  return verifySession((await cookies()).get(SESSION_COOKIE)?.value);
}

export async function requireSession(role?: Role) {
  const user = await getSession();
  if (!user) throw new HttpError(401, 'Please log in to continue.');
  if (role && user.role !== role) throw new HttpError(403, 'Administrator access is required.');
  return user;
}

export const sessionCookieOptions = {
  httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' as const,
  path: '/', maxAge: SESSION_SECONDS,
};
