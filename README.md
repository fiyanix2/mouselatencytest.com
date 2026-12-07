# Mouse Latency Test

A production-ready, SEO-optimized static site for **mouselatencytest.com** that measures mouse
click latency, clicks per second, and estimated polling rate in the browser.

- **Live site:** https://mouselatencytest.com
- **GitHub:** https://github.com/fiyanix2/mouselatencytest.com
- **Cloudflare Pages project:** `mouse-latency-test` (production branch `main`, output `dist`)

Built with Astro 5, Tailwind CSS 4, and vanilla JavaScript using high-resolution
`performance.now()` timers. No backend, no cookies required for the test, 100% client-side.

## Commands

| Command           | Action                                       |
| ----------------- | -------------------------------------------- |
| `npm install`     | Install dependencies                         |
| `npm run dev`     | Start dev server at `http://localhost:4321`  |
| `npm run build`   | Build static site to `./dist`                |
| `npm run preview` | Preview the production build locally         |

## Pages

- `/` — homepage with the interactive latency test and ~1,000 words of SEO content
- `/about`, `/contact`, `/privacy-policy`, `/disclaimer`
- `/404` — friendly not-found page

## How the measurement works

- **Click latency:** the difference between the input event timestamp and the next animation
  frame. This includes OS input handling, browser work, and display refresh, so it is a
  click-to-screen figure rather than a switch-only figure. A note in `LatencyTest.astro` and on
  the page says so.
- **Polling rate:** consecutive `pointermove` timestamps (including coalesced events where
  supported) are sampled, the 25th-percentile interval is taken, and the result is snapped to a
  standard rate (125/250/500/1000/2000/4000/8000 Hz).
- **Clicks per second:** clicks in the trailing 1,000 ms window.

Timings are approximate by nature; do not present them as lab-grade hardware measurements.

## Contact form

The form posts to [Web3Forms](https://web3forms.com). Replace `YOUR_WEB3FORMS_ACCESS_KEY` in
`src/pages/contact.astro` with your access key. Until then, submitting opens the visitor's email
app with the message pre-filled to `support@mouselatencytest.com`.

## SEO

- Unique title, meta description, canonical URL, Open Graph and Twitter Card tags per page
- `@astrojs/sitemap` generates `sitemap-index.xml` at build time
- `public/robots.txt` points to the sitemap
- FAQPage and WebSite JSON-LD on the homepage
- 1200×630 social image at `public/og-image.png` (regenerate with `node scripts/generate-og.mjs`)

Update `site` in `astro.config.mjs` and `src/config.ts` if the domain changes.

## Deploy to Cloudflare Pages

1. Push this folder to a GitHub repository.
2. In Cloudflare Pages, create a project connected to that repository.
3. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
4. Add the custom domain `mouselatencytest.com`.

Or deploy from the CLI with Wrangler:

```bash
npm run build
npx wrangler pages deploy dist --project-name mouse-latency-test
```

## Advertising

The privacy policy is written to include the disclosures Google AdSense expects. Add the AdSense
script and `ads.txt` only after the site is approved; the test itself does not depend on ads.

## Audit scripts

`scripts/audit.mjs` reports word counts and broken internal links in `dist`.
`scripts/audit2.mjs` checks title/meta lengths, canonicals, and sitemap URLs.
`scripts/qa.mjs` and `scripts/qa2.mjs` use `playwright-core` with a local Chrome install for
screenshots and interaction checks.
