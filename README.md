# Man and Van Oxfordshire — Website

A modern, SEO-optimised marketing website for **Man and Van Oxfordshire**, built with
**Next.js 15 (App Router) + TypeScript**.

- Live preview (after `npm run dev` / `npm start`): http://localhost:3000
- Domain: **manandvanoxfordshire.co.uk**

---

## Quick start

```bash
npm install       # install dependencies
npm run dev       # start the development server (http://localhost:3000)
npm run build     # create a production build
npm start         # serve the production build
```

---

## What's included

### Pages (45 statically generated routes)
- **Home** — hero, trust bar, intro, services, why-us, how-it-works, areas, gallery, reviews, FAQ
- **8 service pages** — Man & Van, House Removals, Office/Commercial, Student, Furniture, Small Moves, Packing, Storage
- **20 area pages** — Oxford, Summertown, Headington, Cowley, Abingdon, Banbury, Bicester, Witney, Didcot, etc.
- **Reviews** — schema-driven reviews page with rating summary + `Review` structured data
- **About**, **Contact** (quote form + map), **FAQ**, **Blog** (4 SEO articles)
- **`/api/quote`** — serverless route that emails quote requests to your inbox

### Technical SEO
- `LocalBusiness` JSON-LD on every page (NAP, geo, opening hours, aggregate rating, service catalogue)
- `Service`, `FAQPage`, `BreadcrumbList` and `BlogPosting` structured data where relevant
- Auto-generated `sitemap.xml` and `robots.txt`
- Per-page metadata (titles, descriptions, canonical, Open Graph, Twitter cards)
- Semantic HTML, optimised images, `priority` LCP hero image
- **Lighthouse: Accessibility 100 · Best Practices 100 · SEO 100**

---

## Editing content

| What | Where |
| --- | --- |
| Business name, phone, email, address, hours, GMB link | `lib/site.ts` |
| Services, areas, testimonials, FAQs, blog posts | `lib/data.ts` |
| Colours, fonts, spacing | `app/globals.css` (CSS variables in `:root`) |

### Images
The 9 supplied `.webp` images are copied to `public/images/`. Their placements are
defined in `lib/data.ts` under `IMAGES` (hero, intro, about, gallery). To change any
image, replace the file in `public/images/` or update the path in `IMAGES`.

---

## Email delivery (quote form → your inbox)

The quote form posts to `/api/quote`, which sends the lead straight to your inbox
via **Resend** (free tier: 100 emails/day). If no API key is configured, it
automatically falls back to opening the visitor's email client so you never miss a lead.

1. Create a free account at <https://resend.com>
2. Verify your domain `manandvanoxfordshire.co.uk`
3. Copy `.env.example` to `.env.local` and paste your API key:

```env
RESEND_API_KEY=re_xxxxxxxxxxxx
TO_EMAIL=info@manandvanoxfordshire.co.uk
FROM_EMAIL=info@manandvanoxfordshire.co.uk
```

> **Note:** the sending address (`FROM_EMAIL`) must be on a domain you've verified in
> Resend. During initial testing you can use `onboarding@resend.dev` as the sender,
> but it will only deliver to your own account email.

## Notes

- **Social links** (Facebook/Instagram) point to placeholder URLs — update them in
  `components/Footer.tsx`.
- **Reviews** are starter examples in `lib/data.ts` (`REVIEWS`) — replace them with
  your real Google reviews, then link your Google Business Profile to drive more.
- **Star ratings in Google search** come from your Google Business Profile (not
  self-hosted review markup), so keep collecting reviews on Google too.

## Deploying

> **Full step-by-step guide** (Vercel, custom domain, email, Google Analytics,
> Search Console, sitemap) is in **[DEPLOYMENT.md](./DEPLOYMENT.md)**.

This is a static-friendly Next.js app. Recommended hosts:

- **Vercel** — `vercel` CLI, or connect the repo (zero config)
- **Netlify** — build command `npm run build`, publish directory `.next` (or use `output: "export"` for pure static)

Then point `manandvanoxfordshire.co.uk` at the deployment and submit `sitemap.xml` in Google Search Console.
