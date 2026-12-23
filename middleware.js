/* Every visitor must pass reCAPTCHA before any page, asset, or API is served */
import { PASS_COOKIE, SITE_KEY, gateReady, isValidPass, readCookie } from './lib/gate-pass.cjs';

export const config = {
  runtime: 'nodejs',
  matcher: ['/((?!api/gate$|icons/coverking-icon\\.png$).*)']
};

const CONTINUE = () => new Response(null, { headers: { 'x-middleware-next': '1' } });

const page = body => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Cover King - Quick check</title>
<link rel="icon" type="image/png" href="/icons/coverking-icon.png">
<link rel="apple-touch-icon" href="/icons/coverking-icon.png">
<style>
  :root { --bg:#0d0d0d; --card:#ffffff; --ink:#1a1a1a; --muted:#5c5c5c; --red:#d32424; }
  * { box-sizing:border-box; }
  body { margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center; padding:24px;
         background:var(--bg); color:var(--ink); font-family:"Open Sans",system-ui,-apple-system,"Segoe UI",sans-serif; }
  main { width:100%; max-width:420px; background:var(--card); border-top:6px solid var(--red); border-radius:16px;
         padding:32px 28px; display:flex; flex-direction:column; align-items:center; gap:16px; text-align:center; }
  h1 { margin:0; font-size:1.5rem; }
  p { margin:0; color:var(--muted); line-height:1.5; font-size:0.95rem; }
  #msg { min-height:1.5em; color:var(--red); font-weight:600; }
  .logo { width:88px; height:88px; display:block; }
</style>
</head>
<body>
<main>
${body}
</main>
</body>
</html>`;

const gatePage = () =>
  page(`<img class="logo" src="/icons/coverking-icon.png" alt="Cover King" width="88" height="88">
<h1>Quick check before you enter</h1>
<p>Please confirm you&rsquo;re human to continue to Coverking.</p>
<div class="g-recaptcha" data-sitekey=${JSON.stringify(SITE_KEY)} data-callback="ckPassed" data-expired-callback="ckExpired"></div>
<p id="msg" role="status" aria-live="polite"></p>
<script>
  function ckExpired(){ document.getElementById('msg').textContent = 'The check expired, please tick the box again.'; }
  async function ckPassed(token){
    var msg = document.getElementById('msg');
    msg.textContent = 'Verifying...';
    try {
      var res = await fetch('/api/gate', { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ token: token }), credentials:'same-origin' });
      if (!res.ok) throw new Error(String(res.status));
      msg.textContent = 'Thanks! Loading the site...';
      location.reload();
    } catch (e) {
      msg.textContent = 'Verification failed, please try again.';
      if (window.grecaptcha) grecaptcha.reset();
    }
  }
</script>
<script src="https://www.google.com/recaptcha/api.js" async defer></script>`);

const headers = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };

export default async function middleware(request) {
  if (await isValidPass(readCookie(request, PASS_COOKIE))) return CONTINUE();

  if (!gateReady()) {
    console.error('Site gate: RECAPTCHA_SITE_KEY / RECAPTCHA_SECRET_KEY missing');
    return new Response(page('<h1>Temporarily unavailable</h1><p>Please try again shortly.</p>'), { status: 503, headers });
  }

  const wantsHtml = request.method === 'GET' && (request.headers.get('accept') || '').includes('text/html');
  if (!wantsHtml) {
    return Response.json({ error: 'verification required' }, { status: 403, headers: { 'Cache-Control': 'no-store' } });
  }
  return new Response(gatePage(), { status: 403, headers });
}
