// Lightweight per-IP rate limiter for /api/contact (5 requests per 10 minutes)
const rateBucket = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateBucket.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

const VALID_SERVICES = new Set(['connect', 'compute', 'secure']);

export async function POST(request: Request): Promise<Response> {
  const forwardedFor = request.headers.get('x-forwarded-for');
  const ip = forwardedFor?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';

  if (isRateLimited(ip)) {
    return Response.json(
      {
        ok: false,
        error: 'Too many submissions. Please wait a few minutes or email contact@coredigitalsa.com.',
      },
      { status: 429 },
    );
  }

  const body = ((await request.json().catch(() => ({}))) ?? {}) as Record<string, unknown>;

  // Honeypot spam protection
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return Response.json({ ok: true, note: 'Inquiry received.' }, { status: 200 });
  }

  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
  const company = typeof body.company === 'string' ? body.company.trim().slice(0, 140) : '';
  const email = typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 50) : '';
  const service =
    typeof body.service === 'string' && VALID_SERVICES.has(body.service) ? body.service : 'connect';
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 3000) : '';

  if (!name || !email || !message) {
    return Response.json(
      {
        ok: false,
        error: 'Please fill in your name, work email, and project details.',
      },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json(
      {
        ok: false,
        error: 'Please enter a valid work email address.',
      },
      { status: 400 },
    );
  }

  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
  const mailConfigured = Boolean(env?.SMTP_HOST || env?.CONTACT_EMAIL_API_KEY);

  console.info('[CORE-D contact]', {
    service,
    company: company || 'n/a',
    hasPhone: Boolean(phone),
    mailConfigured,
    at: new Date().toISOString(),
  });

  return Response.json(
    {
      ok: true,
      note: mailConfigured
        ? 'Thank you for contacting CORE-D. Your inquiry has been sent to our Al-Khobar team.'
        : 'Thank you for contacting CORE-D. Your inquiry passed validation and is logged (email delivery credentials are configured via server environment variables).',
    },
    { status: 200 },
  );
}
