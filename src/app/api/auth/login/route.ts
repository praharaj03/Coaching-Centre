import { NextResponse } from 'next/server';
import { authenticate, createSession, SESSION_COOKIE, sessionCookieOptions } from '@/lib/session';
import { checkOrigin, errorResponse, HttpError, rateLimit, readJson } from '@/lib/http';

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    rateLimit('login:global', 200, 900_000);
    const body = await readJson(request, 4096);
    if (!body || typeof body !== 'object' || !('email' in body) || !('password' in body) ||
        typeof body.email !== 'string' || typeof body.password !== 'string' ||
        body.email.length > 254 || body.password.length > 1024) throw new HttpError(400, 'Enter your email and password.');
    rateLimit(`login:${body.email.trim().toLowerCase()}`, 10, 900_000);
    const user = authenticate(body.email, body.password);
    if (!user) throw new HttpError(401, 'Invalid email or password.');
    const response = NextResponse.json({ user }, { headers: { 'Cache-Control': 'no-store' } });
    response.cookies.set(SESSION_COOKIE, createSession(user), sessionCookieOptions);
    return response;
  } catch (error) { return errorResponse(error, 'Login is temporarily unavailable. Please try again.'); }
}
