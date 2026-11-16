import { NextResponse } from 'next/server';
import { SESSION_COOKIE, sessionCookieOptions } from '@/lib/session';
import { checkOrigin, errorResponse } from '@/lib/http';

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const response = NextResponse.json({ success: true }, { headers: { 'Cache-Control': 'no-store' } });
    response.cookies.set(SESSION_COOKIE, '', { ...sessionCookieOptions, maxAge: 0 });
    return response;
  } catch (error) { return errorResponse(error, 'Logout failed. Please try again.'); }
}
