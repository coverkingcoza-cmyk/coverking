/* Checks reCAPTCHA, then emails the enquiry. Keys live in Vercel > Settings > Environment Variables */
const env = process.env;
const SITE = env.RECAPTCHA_SITE_KEY || env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
const SECRET = env.RECAPTCHA_SECRET_KEY || env.RECAPTCHA_SECRET;
const HOSTS = ['coverking.co.za', 'www.coverking.co.za'];
const ready = () => Boolean(SITE && SECRET && env.RESEND_API_KEY);
const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

/* ===== Automatic replies to the customer ===== */
const isEmail = e => /^\S+@\S+\.\S+$/.test(e);

/* First name only, letters only, so nobody can put links or spam into a message sent in our name */
const firstName = n => (n.split(/\s+/)[0] || '').replace(/[^\p{L}\p{M}'-]/gu, '').slice(0, 30) || 'there';

/* 084 987 6840 -> 27849876840. Returns '' if the number does not look usable */
function waNumber(phone) {
  const d = phone.replace(/\D/g, '');
  if (phone.startsWith('+')) return d.length >= 10 ? d : '';
  if (/^0\d{9}$/.test(d)) return '27' + d.slice(1);
  return /^27\d{9}$/.test(d) ? d : '';
}

async function send(label, url, token, body) {
  const r = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000)
  });
  if (!r.ok) console.error(label + ' auto-reply failed', r.status, await r.text());
}

function emailReply(name, email) {
  if (!isEmail(email)) return;
  return send('Email', 'https://api.resend.com/emails', env.RESEND_API_KEY, {
    from: env.MAIL_FROM || 'Cover King Website <website@coverking.co.za>',
    to: email,
    reply_to: env.MAIL_TO || 'info@coverking.co.za',
    subject: 'We received your request - Cover King',
    text: `Hi ${firstName(name)},

Thank you for contacting Cover King. We have received your request and will get back to you soon.

Please note: no work starts without a deposit of at least 50% (60% for Outdoor Blinds).

Cover King
Phone / WhatsApp: +27 84 987 6840
Email: info@coverking.co.za
Hours: Mon-Thu 07:00-16:00, Friday 07:00-15:00`
  });
}

/* Stays switched off until the three WHATSAPP_ settings are added in Vercel */
function whatsappReply(name, phone) {
  const to = waNumber(phone);
  const { WHATSAPP_TOKEN: token, WHATSAPP_PHONE_ID: id, WHATSAPP_TEMPLATE: template } = env;
  if (!to || !token || !id || !template) return;
  return send('WhatsApp', `https://graph.facebook.com/${env.WHATSAPP_API_VERSION || 'v25.0'}/${id}/messages`, token, {
    messaging_product: 'whatsapp',
    to,
    type: 'template',
    template: {
      name: template,
      language: { code: env.WHATSAPP_LANG || 'en' },
      components: [{ type: 'body', parameters: [{ type: 'text', text: firstName(name) }] }]
    }
  });
}

export async function GET() {
  return reply(200, { ready: ready(), siteKey: SITE || '' });
}

export async function POST(request) {
  if (!ready()) return reply(503, { error: 'not configured' });
  let fd;
  try { fd = await request.formData(); } catch { return reply(400, { error: 'bad request' }); }
  const get = (k, max = 200) => String(fd.get(k) || '').trim().slice(0, max);

  if (get('website')) return reply(200, { ok: true }); // spam trap
  const token = get('g-recaptcha-response', 4000);
  if (!token) return reply(400, { error: 'captcha missing' });
  const check = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret: SECRET, response: token })
  }).then(r => r.json());
  if (!check.success || !HOSTS.includes(check.hostname)) {
    console.error('reCAPTCHA failed', check);
    return reply(400, { error: 'captcha failed' });
  }

  const name = get('name'), phone = get('phone'), email = get('email'), details = get('details', 5000);
  if (!name || !phone) return reply(400, { error: 'name and phone required' });
  const photos = fd.getAll('photos').filter(p => typeof p !== 'string').slice(0, 8);
  const attachments = await Promise.all(photos.map(async p => ({
    filename: p.name, content: Buffer.from(await p.arrayBuffer()).toString('base64')
  })));

  const sent = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.MAIL_FROM || 'Cover King Website <website@coverking.co.za>',
      to: env.MAIL_TO || 'info@coverking.co.za',
      reply_to: isEmail(email) ? email : undefined,
      subject: get('subject') || 'Website enquiry',
      text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nVehicle: ${get('vehicle')}\n\n${details}`,
      attachments
    })
  });
  if (!sent.ok) {
    console.error('Resend failed', sent.status, await sent.text());
    return reply(502, { error: 'email failed' });
  }

  /* Your copy has arrived. A failed auto-reply must not show the customer an error */
  const results = await Promise.allSettled([emailReply(name, email), whatsappReply(name, phone)]);
  results.filter(r => r.status === 'rejected').forEach(r => console.error('Auto-reply error', r.reason));
  return reply(200, { ok: true });
}
