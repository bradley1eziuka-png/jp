import { createFileRoute, redirect } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { galleryEnabled, galleryPhotos, beforeAfterPairs } from "@/lib/gallery";
import { Reveal } from "@/components/reveal";
import { BeforeAfter } from "@/components/before-after";
import { pageHead } from "@/lib/seo";
import { titles } from "@/lib/seo-copy";
import { PageHero } from "./how-it-works";

// Hidden until authentic JP Services photos exist. While disabled, this route
// redirects home and is not linked from the nav, footer, or sitemap.
// Enable: add photos in src/lib/gallery.ts and set business.features.gallery = true.
export const Route = createFileRoute("/gallery")({
  beforeLoad: () => {
    if (!galleryEnabled) throw redirect({ to: "/" });
  },
  head: () =>
    pageHead({
      title: titles.gallery,
      description: `Photos of junk removal projects completed by ${business.name} in Suring, WI and surrounding communities.`,
      path: "/gallery",
    }),
  component: Gallery,
});

function Gallery() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Our Work"
        title="From Cluttered to Clear"
        text={`Recent projects from ${business.name}.`}
      />
      {beforeAfterPairs.length > 0 && (
        <section className="bg-background py-16 lg:py-24">
          <div className="mx-auto max-w-[1400px] space-y-10 px-4 lg:px-8">
            {beforeAfterPairs.map((p) => (
              <Reveal key={p.before} className="mx-auto max-w-4xl">
                <BeforeAfter beforeSrc={p.before} afterSrc={p.after} alt={p.alt} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
      {galleryPhotos.length > 0 && (
        <section className="bg-secondary/60 py-16 lg:py-24">
          <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {galleryPhotos.map((g, i) => (
                <Reveal key={g.src} delay={i * 70}>
                  <figure className="group overflow-hidden rounded-2xl border border-border bg-card shadow-[0_10px_40px_-24px_rgba(0,0,0,0.25)]">
                    <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                      <img
                        src={g.src}
                        alt={g.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="px-5 py-4 font-display text-sm font-bold text-foreground">
                      {g.label}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
