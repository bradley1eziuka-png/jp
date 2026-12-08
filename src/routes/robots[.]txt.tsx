import { createFileRoute } from "@tanstack/react-router";
import { business, siteIsIndexable } from "@/lib/business";

// Preview-safe robots.txt: blocks all crawlers until the production domain is
// configured (VITE_SITE_URL) and indexing is enabled (VITE_ALLOW_INDEXING=true).
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () => {
        const body = siteIsIndexable
          ? `User-agent: *\nAllow: /\n\nSitemap: ${business.siteUrl}/sitemap.xml\n`
          : `User-agent: *\nDisallow: /\n`;
        return new Response(body, {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      },
    },
  },
});
