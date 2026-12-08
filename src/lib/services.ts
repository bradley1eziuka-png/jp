// Service catalog — single source of truth used by the homepage services
// grid, the header dropdown, the footer, and the three service pages.
import type { ServiceSlug } from "./service-slugs";

export interface Service {
  slug: ServiceSlug;
  title: string;
  /** Used as the <title> prefix: `${seoName} in Suring, WI | JP Services` */
  short: string;
  description: string;
  metaDescription: string;
  items: string[];
  benefits: string[];
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: "junk-removal",
    title: "Junk Removal",
    short:
      "Convenient removal of unwanted furniture, mattresses, household clutter, and bulky items. We take care of the lifting and hauling, making it easier to maintain a clean and organized property.",
    description:
      "Whether you're clearing out a garage, replacing old furniture, or making more room at home, JP Services provides convenient junk removal throughout Suring and surrounding communities. We offer free estimates, clear communication, and fair pricing based on the specific requirements of your project.",
    metaDescription:
      "Junk removal in Suring, WI and surrounding communities: furniture, mattresses, household clutter, and bulky items. Free estimates from locally owned JP Services.",
    items: [
      "Furniture",
      "Couches and chairs",
      "Mattresses",
      "Household clutter",
      "Unwanted bulky items",
      "General non-hazardous junk",
    ],
    benefits: [
      "Free, no-obligation estimates",
      "We handle the lifting and hauling",
      "Responsive communication",
    ],
    faqs: [
      {
        q: "What types of junk can you remove?",
        a: "We remove unwanted furniture, mattresses, household clutter, and other accepted non-hazardous items. Contact us if you're unsure about a particular item.",
      },
      {
        q: "Do I need to move the items outside?",
        a: "No. We handle the lifting and hauling. Let us know where the items are located, and we'll go over access when we prepare your estimate.",
      },
    ],
  },
  {
    slug: "renovation-debris-removal",
    title: "Renovation Debris Removal",
    short:
      "Keep your renovation project moving with efficient removal of unwanted wood, drywall, flooring, and other remodeling debris. We help clear leftover materials so you can focus on your project.",
    description:
      "Renovation projects often leave behind piles of unwanted materials. JP Services helps homeowners and property owners remove renovation debris efficiently, keeping job sites and properties cleaner and more organized without the hauling.",
    metaDescription:
      "Renovation debris removal in Suring, WI: scrap wood, drywall, flooring, old cabinets, and remodeling debris hauled away. Request a free estimate from JP Services.",
    items: [
      "Scrap wood",
      "Drywall",
      "Flooring materials",
      "Old cabinets",
      "Remodeling debris",
      "Other accepted non-hazardous renovation materials",
    ],
    benefits: ["A cleaner job site", "No hauling on your end", "Free, no-obligation estimates"],
    faqs: [
      {
        q: "What renovation debris do you remove?",
        a: "We remove accepted renovation debris, including unwanted wood, drywall, flooring, old cabinets, and other remodeling materials. Contact us if you're unsure about a particular material.",
      },
      {
        q: "Can you take hazardous materials?",
        a: "We only handle non-hazardous materials. If you're unsure whether something qualifies, give us a call and we'll let you know.",
      },
    ],
  },
  {
    slug: "small-shed-removal",
    title: "Small Shed Removal",
    short:
      "Remove unwanted small sheds and free up valuable space on your property. We provide customized estimates based on the structure's size, condition, and accessibility.",
    description:
      "Have an old or unwanted small shed taking up space on your property? JP Services offers small shed removal throughout Suring and nearby communities. Tell us about the shed's size, condition, and location, and we'll discuss your project and provide an estimate.",
    metaDescription:
      "Small shed removal in Suring, WI and nearby communities. Tell us the size and condition of your shed and get a free estimate from JP Services.",
    items: [
      "Old or unwanted small sheds",
      "Sheds taking up yard space",
      "Free estimate based on size and condition",
    ],
    benefits: [
      "Free up yard space",
      "Estimate based on your structure",
      "Responsive communication",
    ],
    faqs: [
      {
        q: "Can you remove an old shed?",
        a: "Yes. We offer small shed removal. Contact us with information about the shed's size and condition so we can discuss your needs.",
      },
      {
        q: "What information should I share about my shed?",
        a: "The approximate size, its condition, and where it sits on your property help us give you an accurate estimate. A quick description when you call or request an estimate is plenty.",
      },
    ],
  },
];
