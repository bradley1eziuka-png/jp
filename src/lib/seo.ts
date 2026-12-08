// SEO helpers: page head (title, description, OG, canonical) and JSON-LD.
import { business, siteIsIndexable, hours, communities, counties } from "./business";
import { images } from "./images";
import { services } from "./services";

export const siteName = business.name;

function abs(path: string) {
  return business.siteUrl ? `${business.siteUrl}${path}` : undefined;
}

interface PageHeadInput {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}

/** Builds title/description/Open Graph/Twitter meta + canonical link for a page. */
export function pageHead({ title, description, path, noindex }: PageHeadInput) {
  const url = abs(path === "/" ? "/" : path);
  const image = abs(images.ogImage);
  const meta: Record<string, string>[] = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: siteName },
    { property: "og:locale", content: "en_US" },
    {
      name: "twitter:card",
      content: image ? "summary_large_image" : "summary",
    },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
  if (url) meta.push({ property: "og:url", content: url });
  if (image) {
    meta.push(
      { property: "og:image", content: image },
      {
        property: "og:image:alt",
        content: `${business.name} junk removal logo`,
      },
      { name: "twitter:image", content: image },
    );
  }
  if (!siteIsIndexable || noindex) {
    meta.push({ name: "robots", content: "noindex, nofollow" });
  }
  const links = url ? [{ rel: "canonical", href: url }] : [];
  return { meta, links };
}

/** schema.org LocalBusiness (service-area business — no street address published). */
export function localBusinessJsonLd() {
  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    legalName: business.legalName,
    description:
      "Locally owned, owner-operated junk removal in Suring, WI: junk removal, renovation debris removal, and small shed removal.",
    telephone: business.phoneE164,
    email: business.email,
    founder: { "@type": "Person", name: business.owner },
    // Service-area business: the owner's residential address is intentionally omitted.
    areaServed: [
      ...communities.map((c) => ({
        "@type": "City",
        name: `${c}, ${business.stateName}`,
      })),
      ...counties.map((c) => ({
        "@type": "AdministrativeArea",
        name: `${c.name}, ${business.stateName}`,
      })),
    ],
    openingHoursSpecification: hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Junk removal services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.metaDescription,
        },
      })),
    },
  };
  if (business.siteUrl) {
    ld["url"] = business.siteUrl;
    ld["logo"] = abs(images.logoPng);
    ld["image"] = abs(images.ogImage);
  }
  return JSON.stringify(ld);
}

/** Paths included in the sitemap (only pages that are actually live). */
export function sitemapPaths(): string[] {
  const paths = [
    "/",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/service-area",
    "/how-it-works",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return paths;
}
