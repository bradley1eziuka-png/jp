// Centralized business configuration.
// Change the business name, phone, hours, service area, domain, or feature flags
// here once and the entire website (header, footer, hero, services, contact,
// SEO metadata, structured data, CTAs) updates automatically.

export const business = {
  name: "JP Services",
  legalName: "JP Services",
  owner: "Jace Powell",
  tagline: "Your Junk. Our Job.",
  phone: "(920) 595-0229",
  phoneHref: "tel:+19205950229",
  phoneE164: "+19205950229",
  smsHref: "sms:+19205950229",
  email: "pjace8429@gmail.com",
  emailHref: "mailto:pjace8429@gmail.com",

  // Public location. JP Services is a service-area business: the owner's
  // residential address is intentionally NOT stored anywhere in this project.
  city: "Suring",
  state: "WI",
  stateName: "Wisconsin",
  locationShort: "Suring, WI",
  locationLong: "Suring, Wisconsin",
  serviceArea: "Suring & Northeastern Wisconsin",
  timeZone: "America/Chicago",

  /**
   * Production domain. NOT CONFIRMED yet — do not invent one.
   * Set VITE_SITE_URL (e.g. "https://example.com", no trailing slash) in the
   * hosting environment once the domain is connected. Until then canonical
   * URLs, absolute social-image URLs, the sitemap and structured-data URLs are
   * all omitted.
   */
  siteUrl: ((import.meta.env["VITE_SITE_URL"] as string | undefined) ?? "").replace(/\/+$/, ""),

  /**
   * Search-engine indexing. Off by default (preview/staging safe).
   * To go live: set VITE_SITE_URL AND VITE_ALLOW_INDEXING=true.
   */
  allowIndexing: import.meta.env["VITE_ALLOW_INDEXING"] === "true",

  /**
   * Estimate-form endpoint (e.g. a Formspree/GoHighLevel/other webhook URL).
   * NOT CONFIGURED. Set VITE_ESTIMATE_FORM_ENDPOINT in the hosting environment.
   * While empty, the form will not pretend to submit — it tells visitors to
   * call or text instead.
   */
  formEndpoint: (
    (import.meta.env["VITE_ESTIMATE_FORM_ENDPOINT"] as string | undefined) ?? ""
  ).trim(),

  /** Sections hidden until authentic content exists. Flip to true to enable. */
  features: {
    reviews: false, // also requires entries in src/lib/reviews.ts
    gallery: false, // also requires entries in src/lib/gallery.ts
  },
};

export const siteIsIndexable = Boolean(business.siteUrl) && business.allowIndexing;

/** Business hours (Central Time). `days` use schema.org day names. */
export const hours = [
  {
    label: "Monday – Thursday",
    short: "Mon–Thu",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "16:30",
    closes: "21:00",
    display: "4:30 PM – 9:00 PM",
  },
  {
    label: "Friday – Sunday",
    short: "Fri–Sun",
    days: ["Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "21:00",
    display: "8:00 AM – 9:00 PM",
  },
];

export const communities = [
  "Suring",
  "Breed",
  "Mountain",
  "Gillett",
  "How",
  "Shawano",
  "Cecil",
  "Green Valley",
  "Pulcifer",
  "Green Bay",
];

export const counties = [
  { name: "Oconto County", coverage: "All of Oconto County", full: true },
  {
    name: "Brown County",
    coverage: "Select areas of Brown County",
    full: false,
  },
  {
    name: "Shawano County",
    coverage: "Select areas of Shawano County",
    full: false,
  },
  {
    name: "Forest County",
    coverage: "Select areas of Forest County",
    full: false,
  },
];

// Helper: human phone for display (same as business.phone)
export function phoneDisplay() {
  return business.phone;
}
