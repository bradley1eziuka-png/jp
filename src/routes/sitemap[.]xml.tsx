import { createFileRoute } from "@tanstack/react-router";
import { business, siteIsIndexable } from "@/lib/business";
import { sitemapPaths } from "@/lib/seo";

// Sitemap is only published once the production domain is configured
// (VITE_SITE_URL) and indexing is enabled (VITE_ALLOW_INDEXING=true).
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        if (!siteIsIndexable) {
          return new Response("Not found", { status: 404 });
        }
        const urls = sitemapPaths()
          .map((p) => `  <url><loc>${business.siteUrl}${p === "/" ? "/" : p}</loc></url>`)
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml; charset=utf-8" },
        });
      },
    },
  },
});
