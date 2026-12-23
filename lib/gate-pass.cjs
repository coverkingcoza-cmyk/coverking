/* Signed "human verified" pass shared by middleware.js and api/gate.mjs.
   CommonJS so both the CJS-compiled middleware and the ESM function can load it. */
const PASS_COOKIE = 'ck_pass';
const PASS_TTL_SECONDS = 60 * 60 * 24 * 7;
const ALLOWED_HOSTS = ['coverking.co.za', 'www.coverking.co.za'];

const env = process.env;
const SITE_KEY = env.RECAPTCHA_SITE_KEY || env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '';
const SECRET = env.RECAPTCHA_SECRET_KEY || env.RECAPTCHA_SECRET || '';
const gateReady = () => Boolean(SITE_KEY && SECRET);

const encoder = new TextEncoder();
let keyPromise;
const hmacKey = () =>
  (keyPromise ||= crypto.subtle.importKey(
    'raw',
    encoder.encode(`ck-gate-pass:${SECRET}`),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  ));

const toB64Url = bytes =>
  btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64Url = str => {
  const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(bin, c => c.charCodeAt(0));
};

async function createPass() {
  const expires = String(Math.floor(Date.now() / 1000) + PASS_TTL_SECONDS);
  const sig = await crypto.subtle.sign('HMAC', await hmacKey(), encoder.encode(expires));
  return `${expires}.${toB64Url(sig)}`;
}

async function isValidPass(value) {
  if (!SECRET || !value) return false;
  const [expires, sig] = value.split('.');
  if (!/^\d{10}$/.test(expires || '') || !sig) return false;
  if (Number(expires) < Date.now() / 1000) return false;
  try {
    return await crypto.subtle.verify('HMAC', await hmacKey(), fromB64Url(sig), encoder.encode(expires));
  } catch {
    return false;
  }
}

function readCookie(request, name) {
  const header = request.headers.get('cookie') || '';
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return v.join('=');
  }
  return '';
}

exports.PASS_COOKIE = PASS_COOKIE;
exports.PASS_TTL_SECONDS = PASS_TTL_SECONDS;
exports.ALLOWED_HOSTS = ALLOWED_HOSTS;
exports.SITE_KEY = SITE_KEY;
exports.gateReady = gateReady;
exports.createPass = createPass;
exports.isValidPass = isValidPass;
exports.readCookie = readCookie;
