// Project gallery. EMPTY on purpose: no authentic JP Services job photos have
// been supplied. Do not add stock or other companies' photos here.
// To enable: add real photos (optimized, in /public/images) AND set
// business.features.gallery = true.
import { business } from "./business";

export interface GalleryPhoto {
  src: string;
  label: string;
  alt: string;
}

export interface BeforeAfterPair {
  before: string;
  after: string;
  alt: string;
}

export const galleryPhotos: GalleryPhoto[] = [];
export const beforeAfterPairs: BeforeAfterPair[] = [];

export const galleryEnabled =
  business.features.gallery && (galleryPhotos.length > 0 || beforeAfterPairs.length > 0);
