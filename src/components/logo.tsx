import { images } from "@/lib/images";
import { business } from "@/lib/business";

// Official JP Services logo (background removed, aspect ratio preserved).
export function Logo({ className = "h-14 w-auto" }: { className?: string }) {
  return (
    <img
      src={images.logo}
      width={images.logoWidth}
      height={images.logoHeight}
      alt={`${business.name} — junk removal in ${business.locationShort}`}
      className={className}
      decoding="async"
    />
  );
}
