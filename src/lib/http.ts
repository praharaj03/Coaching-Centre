export class HttpError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export function checkOrigin(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return;
  // Next.js may use its internal hostname for request.url. The Host header is
  // the browser-facing destination; an explicit origin also supports proxies.
  const expected = new URL(process.env.APP_ORIGIN || request.url);
  const host = request.headers.get('host');
  if (!process.env.APP_ORIGIN && host) expected.host = host;
  if (origin !== expected.origin) throw new HttpError(403, 'This request is not allowed.');
}

export async function readJson(request: Request, maxBytes = 16_384): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new HttpError(400, 'A JSON request body is required.');
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxBytes) {
        await reader.cancel();
        throw new HttpError(413, 'The request is too large.');
      }
      chunks.push(value);
    }
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(400, 'Please send valid JSON.');
  } finally { reader.releaseLock(); }
}

// Instance-local protection; multiple replicas need a shared rate limiter.
const attempts = new Map<string, { count: number; resetAt: number }>();
export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  for (const [entry, value] of attempts) if (value.resetAt <= now) attempts.delete(entry);
  const value = attempts.get(key);
  if (value && value.count >= limit) throw new HttpError(429, 'Too many requests. Please try again later.');
  if (!value && attempts.size >= 10_000) throw new HttpError(429, 'Please try again later.');
  attempts.set(key, { count: (value?.count ?? 0) + 1, resetAt: value?.resetAt ?? now + windowMs });
}

export function errorResponse(error: unknown, fallback: string) {
  const status = error instanceof HttpError ? error.status : 503;
  return Response.json({ message: error instanceof HttpError ? error.message : fallback }, {
    status, headers: { 'Cache-Control': 'no-store', ...(status === 429 ? { 'Retry-After': '900' } : {}) },
  });
}
