# VERTEX MIRRORVERSE — Starter Prototype

A mobile-first, multi-page front-end prototype for a fashion discovery product and brand portal.

## Open locally
- Open `index.html` in a browser, or upload this folder to GitHub and deploy it with Cloudflare Pages / another static host.
- Navigation uses hash routes such as `#/try-on` and `#/brand-dashboard`.

## Included routes
Home, About, How it works, Features, Virtual Try-On, AI Style Studio, Digital Wardrobe, Outfit Builder, Discover Fashion, Pricing, Sign Up, Login, Customer Dashboard, Profile, Saved Outfits, Try-on History, Brand Dashboard, Product Catalogue, Analytics, Brand Settings, Privacy, Contact.

## Important prototype limits
- This is a front-end demo, not a production SaaS.
- Sign up/login are demonstrations only. Do not enter a real password.
- Saved products/outfits and demo profile use browser localStorage only; they do not sync across devices or users.
- Photo preview stays in the browser. No photo is uploaded and no AI image is generated.
- Brand analytics are sample numbers, not real customer data.
- Pricing is a draft for testing willingness to pay, not a confirmed market rate.

## Production architecture plan
- Static app: Cloudflare Pages or Workers Static Assets.
- API: Cloudflare Workers.
- Relational data: D1 (brands, users, products, saved looks, consent records, usage ledger).
- Images: R2 private bucket with short-lived signed access; delete raw customer photos after processing unless the customer explicitly chooses otherwise.
- Authentication: use a maintained auth provider or implement secure session handling in Workers. Never store plaintext passwords.
- AI try-on: provider adapter called server-side. Keep API keys in Worker secrets, never in browser JavaScript. Require consent, file validation, rate limits, cost caps and usage metering.
- Brand isolation: every brand-owned record must include `brand_id`; enforce authorization on every API request.
- Payments: integrate only after validating demand; server-side payment webhooks must update subscription and usage entitlements.

## Suggested API routes
- `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`
- `GET/POST /api/brands`, `GET/PATCH /api/brands/:id`
- `GET/POST/PATCH/DELETE /api/products`
- `POST /api/tryons` (consent + quota check + provider call)
- `GET /api/tryons/:id`
- `GET/POST /api/looks`
- `GET /api/analytics/summary`
- `GET/PATCH /api/settings`

## Suggested D1 schema
See `schema.sql`. It is a starting point only; add indexes, migrations and access checks before production.
