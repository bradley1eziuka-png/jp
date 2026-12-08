// True side-by-side before/after layout. Both photos show fully so the
// transformation reads at a glance. Both images are illustrative example
// imagery until replaced with authentic client photos.
export function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeLabel = "Before",
  afterLabel = "After",
  alt = "Example before and after junk removal cleanup",
}: {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  alt?: string;
}) {
  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-secondary shadow-[0_18px_50px_-28px_rgba(0,0,0,0.35)] md:grid-cols-2">
      <figure className="relative aspect-[16/10] overflow-hidden bg-secondary md:aspect-[5/4] md:border-r md:border-border">
        <img
          src={beforeSrc}
          alt={`${alt} — ${beforeLabel}`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-foreground/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-background backdrop-blur">
          {beforeLabel}
        </span>
      </figure>
      <figure className="relative aspect-[16/10] overflow-hidden border-t border-border bg-secondary md:aspect-[5/4] md:border-t-0">
        <img
          src={afterSrc}
          alt={`${alt} — ${afterLabel}`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-accent-foreground">
          {afterLabel}
        </span>
      </figure>
    </div>
  );
}
