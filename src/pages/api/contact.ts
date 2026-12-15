// Contact form handler — runs as a Vercel Function (not pre-rendered).
// Sends the enquiry to CONTACT_TO via the Resend API.
//
// Environment variables (set in Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY        required  Resend API key with "Sending access" only
//   CONTACT_TO            required  where enquiries go, e.g. sales@gemx.com.my
//   CONTACT_FROM          required  verified sender, e.g. "GemX Website <website@gemx.com.my>"
//   TURNSTILE_SECRET_KEY  optional  Cloudflare Turnstile secret; when set, the captcha is enforced
import type { APIRoute } from 'astro';

export const prerender = false;

const LIMITS = { name: 100, company: 150, email: 200, phone: 40, product: 100, message: 5000 } as const;
type Field = keyof typeof LIMITS;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Single-line fields must never contain line breaks (prevents header/subject injection).
const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, ' ').trim();

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const env = import.meta.env;
  const apiKey = env.RESEND_API_KEY;
  const to = env.CONTACT_TO;
  const from = env.CONTACT_FROM;
  if (!apiKey || !to || !from) {
    console.error('Contact form is not configured: missing RESEND_API_KEY, CONTACT_TO or CONTACT_FROM');
    return json(503, { ok: false, error: 'The form is temporarily unavailable. Please email us directly.' });
  }

  // Same-origin check: only accept posts from our own pages.
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && host && new URL(origin).host !== host) return json(403, { ok: false, error: 'Forbidden' });

  if (!(request.headers.get('content-type') || '').includes('application/json')) {
    return json(415, { ok: false, error: 'Unsupported content type' });
  }
  const raw = await request.text();
  if (raw.length > 20_000) return json(413, { ok: false, error: 'Message too long' });

  let body: Record<string, unknown>;
  try { body = JSON.parse(raw); } catch { return json(400, { ok: false, error: 'Invalid request' }); }

  // Honeypot: real users never fill the hidden "website" field. Pretend success to bots.
  if (typeof body.website === 'string' && body.website.trim() !== '') return json(200, { ok: true });

  // Validate fields
  const data = {} as Record<Field, string>;
  const errors: Partial<Record<Field, string>> = {};
  for (const key of Object.keys(LIMITS) as Field[]) {
    const v = typeof body[key] === 'string' ? (body[key] as string) : '';
    data[key] = key === 'message' ? v.trim() : oneLine(v);
    if (data[key].length > LIMITS[key]) errors[key] = `Please keep this under ${LIMITS[key]} characters.`;
  }
  if (!data.name) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.email = 'Please enter a valid email address.';
  if (data.message.length < 10) errors.message = 'Please tell us a little more (at least 10 characters).';
  if (Object.keys(errors).length) return json(422, { ok: false, error: 'Please check the highlighted fields.', fields: errors });

  // Cloudflare Turnstile (enforced only when the secret is configured)
  if (env.TURNSTILE_SECRET_KEY) {
    const token = typeof body.turnstile === 'string' ? body.turnstile : '';
    const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: clientAddress ?? '' }),
    }).then((r) => r.json()).catch(() => ({ success: false }));
    if (!verify.success) return json(400, { ok: false, error: 'Spam check failed. Please refresh the page and try again.' });
  }

  const product = data.product || 'General enquiry';
  const rows: [string, string][] = [
    ['Name', data.name], ['Company', data.company || '-'], ['Email', data.email],
    ['Phone', data.phone || '-'], ['Product', product],
  ];
  const html = `
    <h2 style="font-family:Arial,sans-serif;color:#007a92">New website enquiry</h2>
    <table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#50666c">${k}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join('')}
    </table>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap;border-left:3px solid #00bc60;padding-left:12px">${esc(data.message)}</p>
    <p style="font-family:Arial,sans-serif;font-size:12px;color:#888">Sent from the contact form on gemx.com.my. Reply to this email to answer the customer directly.</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${data.message}`;

  let res: Response;
  try {
  res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: to.split(',').map((s: string) => s.trim()).filter(Boolean),
      reply_to: data.email,
      subject: `Website enquiry: ${product} from ${data.name}`.slice(0, 200),
      html,
      text,
    }),
  });
  } catch (err) {
    console.error('Resend request failed', err);
    return json(502, { ok: false, error: 'Sorry, we could not send your message right now. Please email us directly.' });
  }

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text().catch(() => ''));
    return json(502, { ok: false, error: 'Sorry, we could not send your message right now. Please email us directly.' });
  }
  return json(200, { ok: true });
};

export const ALL: APIRoute = () => json(405, { ok: false, error: 'Method not allowed' });
