// Centralized image map. All assets are self-hosted in /public/images.
//
// No authentic JP Services job photos exist yet. Services without a photo use a
// branded fallback panel (see ServiceVisual) instead of fake or borrowed work.
// To add a photo, drop an optimized file into public/images and reference it here.

export const images = {
  logo: "/images/jp-services-logo.webp",
  logoPng: "/images/jp-services-logo.png",
  logoWidth: 720,
  logoHeight: 484,
  // Illustrative service images (not photos of completed JP Services projects).
  junkRemoval: "/images/junk-removal.webp",
  smallShedRemoval: "/images/small-shed-removal.webp",
  // Generic, unbranded template illustration of renovation debris (not a JP Services job).
  renovationDebris: "/images/renovation-debris.webp",
  ogImage: "/og-image.png",
};

// Hero background (generic illustrative image, heavily overlaid).
export const heroImage = images.renovationDebris;

// Crop focus per image so the main subject stays visible in 16:10 and 4:3 frames.
export const serviceImagePosition: Record<string, string> = {
  "junk-removal": "72% 50%",
  "renovation-debris-removal": "50% 50%",
  "small-shed-removal": "70% 50%",
};

export const serviceImages: Record<string, string | undefined> = {
  "junk-removal": images.junkRemoval,
  "renovation-debris-removal": images.renovationDebris,
  "small-shed-removal": images.smallShedRemoval,
};
