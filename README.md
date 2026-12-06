# Gooma

Bilingual (Uzbek / English) company site for Gooma: products, principles, roadmap and a secure contact form that posts to Telegram.

## Stack

- Next.js 16.5 (App Router, Turbopack) + React 19
- TypeScript, Tailwind CSS 4
- Framer Motion
- Zod (shared client/server validation)
- ESLint 10 + `eslint-config-next`

## Commands

```bash
npm install
npm run dev        # http://localhost:3000 (redirects to /uz)
npm run build
npm start
npm run lint
npm run typecheck
```

Node 22+ is required by Next.js 16.

## Structure

```
src/
  app/
    [locale]/          home, dashboard, kit, products/[slug], catch-all 404
    api/contact/       contact endpoint
    robots.ts, sitemap.ts
  components/
    layout/            Header, Footer, ThemeToggle, LocaleSwitch
    sections/          Hero, About, Principles, Products, Roadmap, Contact
    ui/                design-system primitives, loader, logo, loop elements
  content/             all copy and data (typed, uz/en)
  lib/                 i18n, motion, contact schema, intro readiness
  server/              env validation, Telegram, rate limiting
public/
  brand/               logo, intro video, poster, OG image
  boot.js              pre-paint theme + intro gate
```

All user-facing copy lives in `src/content/{uz,en}.ts`; product and contact data live next to it. Secrets are read only in `src/server/env.ts`.

## Page flow

Home page order: intro loader → hero → about → principles → products → roadmap → contact → footer.

- Hero: live Tashkent time, masked headline, animated loop mark, scroll shrink/fade.
- About: dark sticky word-by-word manifesto with video.
- Principles: three sticky stacking panels.
- Products: full-width rows with hover expansion on desktop and accordion on mobile.
- Roadmap: large loop path with scroll progress and moving accent dot.
- Contact: full orange room with an inline sentence-style form and animated success state.
- Footer: full-width outline logo that fills on scroll, navigation, social links and back-to-top loop link.

Motion uses only transform/opacity/clip-path/stroke changes and respects `prefers-reduced-motion`.

## Environment

Copy `.env.example` to `.env.local`:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | yes in production | Canonical origin used for metadata, sitemap, robots and the contact API origin check |
| `TELEGRAM_BOT_TOKEN` | yes for contact form | Bot token from @BotFather |
| `TELEGRAM_CHAT_ID` | yes for contact form | Target chat/channel id |
| `UPSTASH_REDIS_REST_URL` | no | Enables shared rate limiting |
| `UPSTASH_REDIS_REST_TOKEN` | no | Same |

Without Upstash the API falls back to an in-memory limiter (5 requests / 10 minutes / IP, per server instance). Without Telegram credentials a valid contact request returns a generic server error and is not delivered.

Contact API behaviour: `POST /api/contact` only, `application/json`, max 10 KB, same-origin only, honeypot + 2-second time trap, 5 requests / 10 min / IP, Telegram message HTML-escaped, generic error responses, no request contents logged.

## Deploy

1. Set the production origin in `NEXT_PUBLIC_SITE_URL` (no trailing slash needed) and the Telegram variables.
2. Create a bot with @BotFather, send it one message, then read `chat.id` from `https://api.telegram.org/bot<token>/getUpdates`.
3. Deploy to a Node host (Vercel is fine). The API route needs the Node.js runtime (already set).
4. Verify `/robots.txt`, `/sitemap.xml`, OG image (`/brand/og.png`) and a real contact submission.

## TODO before launch

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain.
- [ ] Create the Telegram bot, set `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID`, submit a test contact request.
- [ ] Fill `src/content/contacts.ts` (phone, Telegram, Instagram, email, address). Header/footer/contact section pick these up automatically.
- [ ] Add product URLs in `src/content/products.ts` (`siteUrl`) and confirm final product names.
- [ ] Review the OG image and favicon with the final branding.
- [ ] Run a real-device visual/accessibility pass (keyboard, screen reader, reduced motion, dark mode).
- [ ] Decide whether dashboard authentication/content and analytics/consent are needed.
- [ ] Optional: add Upstash for reliable rate limiting across instances; consider CAPTCHA only if spam appears.

Search the code for `TODO(gooma)` to find every placeholder.

## Security checklist

- [x] Secrets are server-only (`server-only` import in `src/server/env.ts`); nothing sensitive is prefixed with `NEXT_PUBLIC_`.
- [x] The contact payload is validated with the same Zod schema on the client and server; unknown keys are rejected (`.strict()`).
- [x] API accepts POST + JSON only, caps the body at 10 KB, checks `Origin`, and replies with generic error codes.
- [x] Honeypot field and a minimum 2-second fill time reduce trivial bot submissions.
- [x] Rate limiting (Upstash optional, in-memory fallback with expiry sweep).
- [x] Telegram messages are HTML-escaped; names, contacts and messages are never logged.
- [x] Security headers: CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`.
- [x] No `dangerouslySetInnerHTML` in application code.
- [x] `npm audit` reports 0 vulnerabilities.
- [x] Dashboard and UI kit are `noindex` and excluded from the sitemap.
- [ ] CSP uses `'unsafe-inline'` for scripts/styles because Next.js injects inline bootstrap/style content; revisit with nonces if the site stops being fully static.
- [ ] Serve over HTTPS (host-level) and keep dependencies updated.
- [ ] Add authentication before exposing any real dashboard data.

## Notes

- The `/` route redirects to `/uz` via `proxy.ts`; `/en` is fully translated.
- Theme and intro state are applied before paint by `public/boot.js`; the intro is skipped for returning visitors and for `prefers-reduced-motion`.
- All motion respects `prefers-reduced-motion`.
- `src/content/contacts.ts` is intentionally empty until real business details are supplied; public contact rows are hidden when values are `null`.
