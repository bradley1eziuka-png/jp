// Customer reviews. EMPTY on purpose: JP Services is newly established and no
// verified reviews have been supplied. Never add fabricated reviews.
// To enable: add real entries here AND set business.features.reviews = true.
import { business } from "./business";

export interface Review {
  name: string;
  text: string;
  rating?: number;
  source?: string;
}

export const reviews: Review[] = [];

export const reviewsEnabled = business.features.reviews && reviews.length > 0;
