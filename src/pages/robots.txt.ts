export const GET = () =>
  new Response("User-agent: *\nAllow: /\nDisallow: /og/\n\nSitemap: https://sprombash.github.io/sitemap-index.xml\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
