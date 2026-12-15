# GemX Biomass website

Static website for [gemx.com.my](https://gemx.com.my), built with [Astro](https://astro.build) and hosted on Vercel.

## Editing content

Most text lives in **`src/data/site.ts`**:

- `site` — company name, email, phone, WhatsApp, address, logo
- `products` — the four products (name, description, bullet points, image)

Set `phone` or `whatsapp` to show them on the site (a WhatsApp button appears automatically).
To use the real logo, put it in `public/images/` and set `logo: '/images/your-logo.png'`.

Page layouts are in `src/pages/` (`index.astro`, `services.astro`, `contact-us.astro`); styles are in `src/styles/global.css`.

## Contact form

The form posts to `/api/contact` (`src/pages/api/contact.ts`), a Vercel Function that emails the
enquiry through [Resend](https://resend.com). Set these in **Vercel → Project → Settings → Environment Variables**:

| Variable | Example | Secret? |
|---|---|---|
| `RESEND_API_KEY` | `re_…` (Sending access only) | Yes |
| `CONTACT_TO` | `sales@gemx.com.my` | No |
| `CONTACT_FROM` | `GemX Website <website@gemx.com.my>` (domain must be verified in Resend) | No |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret (optional) | Yes |
| `PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key (optional) | No |

Spam protection: hidden honeypot field, same-origin check, server-side validation, and Cloudflare
Turnstile when its keys are set. Never commit real keys; `.env` files are git-ignored.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Deploying

Vercel is connected to this repository: every push to `main` deploys to production automatically,
and other branches get a preview URL.
