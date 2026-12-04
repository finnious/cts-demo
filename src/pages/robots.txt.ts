import type { APIRoute } from 'astro';

// Demo/preview builds block all crawlers. Set PUBLIC_SITE_LIVE=true when the site goes live on www.ctsoftexas.com.
const live = import.meta.env.PUBLIC_SITE_LIVE === 'true';

export const GET: APIRoute = () =>
  new Response(
    live
      ? 'User-agent: *\nAllow: /\n\nSitemap: https://www.ctsoftexas.com/sitemap-index.xml\n'
      : 'User-agent: *\nDisallow: /\n',
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
