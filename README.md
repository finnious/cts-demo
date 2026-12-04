# ctsoftexas.com — Astro rebuild (demo)

Static rebuild of the Creative Turf Solutions WordPress (Divi) site using **Astro**, **Tailwind CSS v4**, hosted on **Cloudflare**.

Content, page URLs, SEO titles/descriptions, images, redirects and the Meta Pixel were all taken from the 2026-12-01 WordPress backup. Wording is unchanged.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in ./dist
npm run deploy     # build + wrangler deploy (needs Cloudflare login)
```

## Deploy to Cloudflare

Cloudflare dashboard → **Workers & Pages → Create → Import a repository** → pick this repo.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Optional env var: `PUBLIC_FORM_ENDPOINT` (see Forms)

`wrangler.jsonc` serves `./dist` as static assets with trailing-slash URLs and the custom 404 page. `public/_redirects` holds the old WordPress redirects.

## Search engine blocking (demo)

Until launch, every page has `<meta name="robots" content="noindex, nofollow">` and `/robots.txt` disallows all crawlers.
**At launch:** add the build variable `PUBLIC_SITE_LIVE=true` in Cloudflare (Worker → Settings → Build → Variables) and redeploy. That restores indexing, the normal robots.txt and the sitemap reference.

## Pages (same URLs as WordPress)

| URL | Source WP page |
| --- | --- |
| `/` | Creative Turf Solutions (front page, ID 30) |
| `/about-us/` `/testimonials/` `/gallery/` | 2016, 2023, 2035 |
| `/putting-greens/` `/lawn-turf/` `/safety-turf-for-kids/` `/artificial-grass-pet-friendly/` `/commercial-use-artificial-grass/` | 2046–2061 |
| `/get-a-price-quote/` `/free-samples/` `/sitemap/` | 5, 2259, 2389 |
| `/best-artificial-turf-in-austin-tx/` `/the-best-putting-greens-in-austin-tx/` | Ads landing pages 2671, 2997 |
| `/thank-you-page/` | 2654 (noindex) |

## Forms — NOT CONNECTED YET

`src/components/QuoteForm.astro` reproduces the three Forminator forms (#2627 quote, #2954 request info, #2975 schedule) with the same fields.

Where submissions go is pending a decision with the CRM/marketing vendor. Set `PUBLIC_FORM_ENDPOINT` to any URL that accepts a form POST (vendor webhook, Cloudflare Worker, etc.). On success the visitor is sent to `/thank-you-page/` and a Meta Pixel `Lead` event fires. With no endpoint, the form runs in **demo mode**: it shows the thank-you message and sends nothing.

Field names posted: `form_name, page, first_name, last_name, phone, email, project_address, message, products[], sample_request, heard_about` (quote) · `name, phone` (info) · `name, phone, email, street, city, state, zip, message` (schedule).

## Editing content

- Business details, nav, video URLs: `src/data/site.ts`
- Gallery image lists: `src/data/galleries.ts`
- Images: `src/assets/uploads/` (same folder layout as `wp-content/uploads`, optimized at build)
- Page copy: `src/pages/*.astro`
