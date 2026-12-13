# Going Live — Man and Van Oxfordshire

Step-by-step guide to deploy this site to a live URL, connect your domain,
enable the contact-form email, and set up Google Analytics + Search Console.

---

## 1. Deploy to Vercel (from GitHub)

1. Create an account at [vercel.com](https://vercel.com) (sign in with GitHub).
2. Click **Add New → Project** → import the repo **`icloudsit/manandvan`**.
3. Vercel auto-detects **Next.js** — keep the defaults and click **Deploy**.
4. You'll get a preview URL like `https://manandvan-xxxx.vercel.app`.

---

## 2. Connect your domain `manandvanoxfordshire.co.uk`

1. In Vercel, open the project → **Settings → Domains** → enter `manandvanoxfordshire.co.uk`.
2. Vercel will show the DNS records to add. In your domain registrar's DNS settings, add:

| Type  | Name/Host | Value                    |
| ----- | --------- | ------------------------ |
| A     | `@`       | `76.76.21.21`            |
| CNAME | `www`     | `cname.vercel-dns.com`   |

3. Wait for DNS to propagate (a few minutes to a few hours). Vercel then auto-issues
   an SSL certificate and serves the site at `https://www.manandvanoxfordshire.co.uk`.
4. (Optional) In **Domains**, set the non-www or www version as the primary and enable
   the redirect so both versions point to one place.

---

## 3. Environment variables (required)

In Vercel: **Project → Settings → Environment Variables** — add these, then **Redeploy**.

| Variable                     | Value                                    | Purpose |
| ---------------------------- | ---------------------------------------- | ------- |
| `RESEND_API_KEY`             | `re_...` (from [resend.com](https://resend.com)) | Sends quote-form leads to your inbox |
| `TO_EMAIL`                   | `info@manandvanoxfordshire.co.uk`        | Lead destination (optional, has default) |
| `FROM_EMAIL`                 | `info@manandvanoxfordshire.co.uk`        | Sender address (must be a verified Resend domain) |
| `NEXT_PUBLIC_GA_ID`          | `G-XXXXXXXXXX`                           | Google Analytics 4 |
| `NEXT_PUBLIC_GSC_VERIFICATION` | `<token>`                              | Search Console HTML-tag token |

> `NEXT_PUBLIC_*` values are embedded at build time, so you must **redeploy** after
> adding or changing them.

---

## 4. Google Analytics 4

1. Go to [analytics.google.com](https://analytics.google.com) → **Admin → Create Property**.
2. Name it "Man and Van Oxfordshire", set the website URL to `https://www.manandvanoxfordshire.co.uk`.
3. Copy the **Measurement ID** (`G-XXXXXXXXXX`).
4. Paste it into the `NEXT_PUBLIC_GA_ID` env var and redeploy.
5. Confirm data is flowing under **Reports → Realtime** (open your site in another tab).

---

## 5. Google Search Console

Two options — pick one (or do both):

### Option A — Domain property (recommended, covers all subdomains/protocols)
1. Go to [search.google.com/search-console](https://search.google.com/search-console) → **Add property → Domain**.
2. Enter `manandvanoxfordshire.co.uk`.
3. Copy the `google-site-verification` TXT value and add it as a **TXT record** at your
   domain registrar (host `@`).
4. Click **Verify** (DNS can take a few minutes to propagate).

### Option B — URL-prefix property (uses the HTML tag)
1. **Add property → URL prefix** → enter `https://www.manandvanoxfordshire.co.uk`.
2. Choose the **HTML tag** method and copy the `content` value (a long string).
3. Paste it into the `NEXT_PUBLIC_GSC_VERIFICATION` env var and redeploy.
4. Click **Verify**.

---

## 6. Submit your sitemap

1. In Search Console, go to **Sitemaps**.
2. Enter `sitemap.xml` and click **Submit**.

The sitemap already lists every page (home, 8 services, 20 areas, reviews, blog, FAQ,
contact, about). After submitting, Google will begin crawling and indexing the site.

---

## 7. Link Search Console + Analytics (optional)

In Search Console → **Settings → Associations**, link your GA4 property. This lets you
see search performance alongside your analytics.

---

### Quick sanity checklist

- [ ] Site loads at `https://www.manandvanoxfordshire.co.uk`
- [ ] `RESEND_API_KEY` set → submit the quote form and receive the email
- [ ] `NEXT_PUBLIC_GA_ID` set → realtime data appears in GA4
- [ ] Search Console property verified
- [ ] `sitemap.xml` submitted
