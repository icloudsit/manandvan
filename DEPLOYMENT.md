# Going Live on GitHub Pages

The site is already on GitHub and a GitHub Actions workflow
(`.github/workflows/deploy.yml`) automatically builds and deploys it on every push.

---

## One step: enable Pages

1. Open your repo: **https://github.com/icloudsit/manandvan**
2. Go to **Settings → Pages**
3. Under **Build and deployment → Source**, choose **"GitHub Actions"**

That's it. The workflow will run (takes ~1 minute) and publish your site.

## Your live URL

**https://icloudsit.github.io/manandvan/**

> Every future `git push` to `main` automatically rebuilds and redeploys the site.

---

## Custom domain (later, when you're ready)

1. **Settings → Pages → Custom domain** → enter `manandvanoxfordshire.co.uk`
2. At your domain registrar, point DNS to GitHub:
   - `www` → `CNAME` → `icloudsit.github.io`
   - apex (`@`) → `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Tell me when you've done this and I'll update the site config (remove the `/manandvan`
   base path and switch the canonical URL to your domain).

---

## Notes

- **Quote form** opens the visitor's email app pre-filled (works on any static host).
  If you want leads delivered *directly* to your inbox without opening their email app,
  I can wire it to [Formspree](https://formspree.io) in a minute.
- **Google Analytics** — set `NEXT_PUBLIC_GA_ID` in the workflow and redeploy (or just
  tell me your `G-XXXXXXXXXX` ID and I'll add it).
- **Search Console** — use the Domain property (DNS TXT) or give me the HTML-tag token.
