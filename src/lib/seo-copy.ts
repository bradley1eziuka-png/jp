// Page titles & descriptions in one place (kept out of seo.ts to avoid import cycles).
import { business } from "./business";

const suffix = `| ${business.name}`;

export const homeTitle = `Junk Removal in Suring, WI ${suffix}`;
export const homeDescription =
  "JP Services offers reliable junk removal, renovation debris removal, and small shed removal in Suring, WI and surrounding areas. Get a free estimate today.";

export const titles = {
  services: `Junk Removal Services in Suring, WI ${suffix}`,
  serviceArea: `Junk Removal in Northeastern Wisconsin ${suffix}`,
  contact: `Get a Free Junk Removal Estimate ${suffix}`,
  about: `About ${business.name} | Local Junk Removal in Suring, WI`,
  howItWorks: `How Junk Removal Works ${suffix}`,
  gallery: `Gallery ${suffix}`,
  reviews: `Customer Reviews ${suffix}`,
  privacy: `Privacy Policy ${suffix}`,
  terms: `Terms of Service ${suffix}`,
};
