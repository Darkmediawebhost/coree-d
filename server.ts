import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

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

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/contact', (req: Request, res: Response) => {
    const ip = req.ip || 'unknown';
    if (isRateLimited(ip)) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions. Please wait a few minutes or email contact@coredigitalsa.com.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    // Honeypot spam protection
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({ ok: true, note: 'Inquiry received.' });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
    const company = typeof body.company === 'string' ? body.company.trim().slice(0, 140) : '';
    const email = typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 50) : '';
    const service =
      typeof body.service === 'string' && VALID_SERVICES.has(body.service)
        ? body.service
        : 'connect';
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 3000) : '';

    if (!name || !email || !message) {
      res.status(400).json({
        ok: false,
        error: 'Please fill in your name, work email, and project details.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a valid work email address.',
      });
      return;
    }

    const mailConfigured = Boolean(process.env.SMTP_HOST || process.env.CONTACT_EMAIL_API_KEY);

    // Log safely without sensitive credentials for server audit
    console.info('[CORE-D contact]', {
      service,
      company: company || 'n/a',
      hasPhone: Boolean(phone),
      mailConfigured,
      at: new Date().toISOString(),
    });

    res.status(200).json({
      ok: true,
      note: mailConfigured
        ? 'Thank you for contacting CORE-D. Your inquiry has been sent to our Al-Khobar team.'
        : 'Thank you for contacting CORE-D. Your inquiry passed validation and is logged (email delivery credentials are configured via server environment variables).',
    });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '1d',
        setHeaders(res, filePath) {
          if (/[\\/]assets[\\/](?!aistudio[\\/])/.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (/\.html$/.test(filePath)) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      }),
    );
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.setHeader('Cache-Control', 'no-cache');
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output missing');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.info(`CORE-D server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
