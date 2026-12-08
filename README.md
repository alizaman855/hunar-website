# Hunar — hunarsialkot.com

Public website for Hunar, a private-label manufacturer in Sialkot, Pakistan (fight gear, leather, instruments).
Next.js (App Router, TypeScript), Tailwind CSS, static pages (SSG). No database, no auth, no CMS. Quote form sends email via SMTP.

## 1. Run locally

```bash
npm install
cp .env.example .env.local   # fill in SMTP values to test the quote form
npm run dev                  # http://localhost:3000
npm run lint && npm run build
```

## 2. How to add a product

1. Put photos in `public/images/<category>/` named `<slug>-main`, `-side`, `-detail`, `-branding` (see `public/images/README.md`).
2. Run `npm run optimize-images` (converts to WebP, max 1600px wide, writes `src/data/image-meta.json`).
3. Add an entry in `src/data/products.ts`:
   ```ts
   {
     slug: "my-new-product",
     name: "My New Product",
     category: "fight-gear",          // fight-gear | leather | instruments
     type: "Boxing gloves",           // creates a filter chip
     description: "…",
     options: ["Sizes…", "Materials…"],
     moq: "50 pairs",                 // optional; shows [PLACEHOLDER] if omitted
     images: ["/images/fight-gear/my-new-product-main.webp", "/images/fight-gear/my-new-product-side.webp"],
     featured: true,                  // optional: show on home page
   }
   ```
4. `git add -A && git commit -m "Add my-new-product" && git push` — Vercel auto-deploys. Sitemap and product page are generated automatically.

`npm run placeholders` regenerates grey placeholder images for any missing file referenced in the data (never overwrites real photos).

Anything marked `[PLACEHOLDER]` on the site (MOQ, lead times, founded year…) is for you to fill in: search the code for `PLACEHOLDER` (`src/data/site.ts`, `src/app/private-label/page.tsx`, `src/app/about/page.tsx`).

## 3. Environment variables

| Variable | Required | Meaning |
|----------|----------|---------|
| `SMTP_HOST` | yes | SMTP server, e.g. `smtp.gmail.com` or your host's mail server |
| `SMTP_PORT` | yes | `465` (SSL) or `587` (STARTTLS) |
| `SMTP_USER` | yes | SMTP login (also the default From address) |
| `SMTP_PASS` | yes | SMTP password / app password |
| `QUOTE_TO` | yes | Inbox that receives quote requests: `sales@hunarsialkot.com` |
| `QUOTE_FROM` | no | From header, e.g. `Hunar Sialkot <sales@hunarsialkot.com>` |
| `NEXT_PUBLIC_SITE_URL` | no | Defaults to `https://hunarsialkot.com` (used for sitemap, OG, schema) |

Without SMTP vars the form shows a friendly "email us instead" message — nothing crashes.

Quote form notes: honeypot field + in-memory rate limit (3 per 10 min per IP, best-effort per serverless instance); customer gets an auto-reply. Logo upload is limited to **4 MB** because Vercel serverless functions reject request bodies above ~4.5 MB.

## 4. Deploy to Vercel and connect hunarsialkot.com

1. vercel.com → **Add New… → Project** → import GitHub repo `hunar-website`. Framework preset: Next.js (auto). No build settings to change.
2. Before deploying, add the env vars from section 3 (Settings → Environment Variables → Production). Deploy.
3. **Settings → Domains** → add `hunarsialkot.com` and `www.hunarsialkot.com`. Set one as primary (the other redirects).
4. At your domain registrar's DNS panel, create:

   | Type | Name / Host | Value |
   |------|-------------|-------|
   | A | `@` | `76.76.21.21` |
   | CNAME | `www` | `cname.vercel-dns.com` |

   Remove any conflicting old A/AAAA/CNAME records for `@` and `www`. (Vercel's Domains page shows the exact values for your project; if they differ, use those.) Keep your existing MX records so `sales@hunarsialkot.com` email keeps working.
5. Wait for DNS (minutes to a few hours). Vercel issues the SSL certificate automatically.
6. Submit `https://hunarsialkot.com/sitemap.xml` in Google Search Console.

## Project layout

```
src/data/products.ts    product data (edit this)
src/data/categories.ts  category copy + SEO titles
src/data/site.ts        contact details, nav
src/app/                pages (/, /[category], /product/[slug], /private-label, /about, /quote, /contact)
src/app/quote/actions.ts  server action: validation, honeypot, rate limit, nodemailer
scripts/                optimize-images.mjs, generate-placeholders.mjs
```
