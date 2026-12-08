import { Armchair, Hammer, Warehouse, type LucideIcon } from "lucide-react";
import { serviceImages, serviceImagePosition } from "@/lib/images";
import { business } from "@/lib/business";
import type { ServiceSlug } from "@/lib/service-slugs";

const icons: Record<ServiceSlug, LucideIcon> = {
  "junk-removal": Armchair,
  "renovation-debris-removal": Hammer,
  "small-shed-removal": Warehouse,
};

const alts: Record<ServiceSlug, string> = {
  "junk-removal": "Unwanted furniture being loaded into a junk removal trailer.",
  "renovation-debris-removal":
    "Pile of drywall, scrap wood, and flooring debris outside a home (illustrative image)",
  "small-shed-removal": "Trailer containing wood debris beside a small backyard shed.",
};

/**
 * Service card / page image. Uses a photo when one exists; otherwise a branded
 * panel (no stock or borrowed project photos are shown as JP Services work).
 */
export function ServiceVisual({
  slug,
  className = "h-full w-full object-cover",
  loading = "lazy",
}: {
  slug: ServiceSlug;
  className?: string;
  loading?: "lazy" | "eager";
}) {
  const src = serviceImages[slug];
  if (src) {
    return (
      <img
        src={src}
        alt={alts[slug]}
        loading={loading}
        className={className}
        style={{ objectPosition: serviceImagePosition[slug] }}
      />
    );
  }
  const Icon = icons[slug];
  return (
    <div
      role="img"
      aria-label={alts[slug]}
      className="relative grid h-full w-full place-items-center overflow-hidden bg-gradient-to-br from-primary via-[#1b4326] to-[#2f5a24]"
    >
      <Icon
        className="absolute -right-4 -bottom-6 h-40 w-40 text-accent/10"
        strokeWidth={1.2}
        aria-hidden
      />
      <div className="relative flex flex-col items-center gap-2 text-primary-foreground">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent text-accent-foreground shadow-lg">
          <Icon className="h-7 w-7" strokeWidth={2.2} />
        </span>
        <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/80">
          {business.name}
        </span>
      </div>
    </div>
  );
}
