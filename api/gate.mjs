/* Verifies the site-entry reCAPTCHA and issues the signed pass cookie */
import { ALLOWED_HOSTS, PASS_COOKIE, PASS_TTL_SECONDS, createPass, gateReady } from '../lib/gate-pass.cjs';

const reply = (status, body, headers = {}) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });

export async function POST(request) {
  if (!gateReady()) return reply(503, { error: 'not configured' });

  let token = '';
  try {
    const body = await request.json();
    token = typeof body?.token === 'string' ? body.token.slice(0, 4000) : '';
  } catch {
    return reply(400, { error: 'bad request' });
  }
  if (!token) return reply(400, { error: 'captcha missing' });

  const check = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret: process.env.RECAPTCHA_SECRET_KEY || process.env.RECAPTCHA_SECRET, response: token })
  })
    .then(r => r.json())
    .catch(() => ({ success: false }));

  if (!check.success || !ALLOWED_HOSTS.includes(check.hostname)) {
    console.error('Gate reCAPTCHA failed', check);
    return reply(400, { error: 'captcha failed' });
  }

  const pass = await createPass();
  return reply(200, { ok: true }, {
    'Set-Cookie': `${PASS_COOKIE}=${pass}; Max-Age=${PASS_TTL_SECONDS}; Path=/; HttpOnly; Secure; SameSite=Lax`
  });
}
