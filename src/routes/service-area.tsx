import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone, MapPin } from "lucide-react";
import { business, communities, counties } from "@/lib/business";
import { Reveal } from "@/components/reveal";
import { pageHead } from "@/lib/seo";
import { titles } from "@/lib/seo-copy";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/service-area")({
  head: () =>
    pageHead({
      title: titles.serviceArea,
      description: `${business.name} is based in Suring, WI and provides junk removal throughout Oconto County and select communities in Brown, Shawano, and Forest counties.`,
      path: "/service-area",
    }),
  component: ServiceArea,
});

function ServiceArea() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Service Area"
        title="Proudly Serving Suring & Northeastern Wisconsin"
        text="Based in Suring, JP Services provides junk removal throughout Oconto County and select surrounding communities in Brown, Shawano, and Forest counties. Not sure if we serve your location? Give us a call or request a free estimate."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              Communities We Serve
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Serving Suring &amp; Nearby Communities
            </h2>
          </Reveal>
          <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {communities.map((c, i) => (
              <Reveal key={c} delay={i * 40} as="li">
                <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground">
                  <MapPin className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.4} />
                  {c}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-secondary/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              County Coverage
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Oconto County &amp; Select Surrounding Areas
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {counties.map((c, i) => (
              <Reveal key={c.name} delay={i * 70}>
                <div
                  className={[
                    "h-full rounded-2xl border p-6",
                    c.full
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card",
                  ].join(" ")}
                >
                  <h3 className="font-display text-lg font-bold">{c.name}</h3>
                  <p
                    className={[
                      "mt-1.5 text-sm",
                      c.full ? "text-primary-foreground/80" : "text-muted-foreground",
                    ].join(" ")}
                  >
                    {c.coverage}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 rounded-2xl bg-primary p-8 text-center text-primary-foreground lg:p-12">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              Not sure if we serve your location?
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/80">
              Give us a call or request a free estimate and we'll let you know.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
              >
                Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </Link>
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-foreground/20"
              >
                <Phone className="h-4 w-4" strokeWidth={2.6} /> Call {business.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
