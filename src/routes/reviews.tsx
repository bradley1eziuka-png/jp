import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { Star, ArrowRight } from "lucide-react";
import { business } from "@/lib/business";
import { reviews, reviewsEnabled } from "@/lib/reviews";
import { Reveal } from "@/components/reveal";
import { pageHead } from "@/lib/seo";
import { titles } from "@/lib/seo-copy";
import { PageHero } from "./how-it-works";

// Hidden until verified customer reviews exist. While disabled, this route
// redirects home and is not linked from the nav, footer, or sitemap.
// Enable: add real reviews in src/lib/reviews.ts and set business.features.reviews = true.
export const Route = createFileRoute("/reviews")({
  beforeLoad: () => {
    if (!reviewsEnabled) throw redirect({ to: "/" });
  },
  head: () =>
    pageHead({
      title: titles.reviews,
      description: `What customers say about ${business.name} junk removal in Suring, WI.`,
      path: "/reviews",
    }),
  component: Reviews,
});

function Reviews() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Customer Experience"
        title="What Customers Say"
        text={`Feedback from customers of ${business.name}.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={r.name + i} delay={i * 80}>
                <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                  {r.rating ? (
                    <div className="flex gap-0.5 text-accent">
                      {Array.from({ length: r.rating }).map((_, k) => (
                        <Star key={k} className="h-4 w-4 fill-accent" strokeWidth={0} />
                      ))}
                    </div>
                  ) : null}
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {r.text}
                  </blockquote>
                  <figcaption className="mt-5 border-t border-border pt-4">
                    <p className="text-sm font-semibold text-foreground">{r.name}</p>
                    {r.source && <p className="text-xs text-muted-foreground">{r.source}</p>}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link
              to="/contact"
              className="btn-accent inline-flex items-center gap-2 px-5 py-3 text-sm"
            >
              Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
