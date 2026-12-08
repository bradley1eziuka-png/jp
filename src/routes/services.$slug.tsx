import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Phone, Check, HelpCircle } from "lucide-react";
import { business } from "@/lib/business";
import { services } from "@/lib/services";
import { serviceImages } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { ServiceVisual } from "@/components/service-visual";
import { Reveal } from "@/components/reveal";
import { EstimateForm } from "@/components/estimate-form";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    // Only the three JP Services slugs exist; anything else (e.g. old template slugs) is a real 404.
    if (!services.some((x) => x.slug === params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const service = services.find((x) => x.slug === params.slug);
    if (!service) {
      return pageHead({
        title: `Services | ${business.name}`,
        description: `${business.name} junk removal services in ${business.locationShort}.`,
        path: "/services",
        noindex: true,
      });
    }
    return pageHead({
      title: `${service.title} in Suring, WI | ${business.name}`,
      description: service.metaDescription,
      path: `/services/${service.slug}`,
    });
  },
  component: ServiceDetail,
});

function ServiceDetail() {
  const { slug } = Route.useParams();
  const service = services.find((s) => s.slug === slug);
  if (!service) {
    notFound();
    return null; // unreachable — notFound() throws — narrows service for TS
  }
  const other = services.filter((s) => s.slug !== slug);

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-primary py-14 text-primary-foreground lg:py-20">
        <div className="absolute inset-0 -z-10">
          {serviceImages[service.slug] && (
            <img
              src={serviceImages[service.slug]}
              alt=""
              aria-hidden
              className="h-full w-full object-cover opacity-25"
              fetchPriority="high"
            />
          )}
          <div className="absolute inset-0 bg-primary/70" />
        </div>
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal>
            <nav className="mb-4 flex items-center gap-2 text-xs font-semibold text-primary-foreground/70">
              <Link to="/" className="hover:text-accent">
                Home
              </Link>
              <span>/</span>
              <Link to="/services" className="hover:text-accent">
                Services
              </Link>
              <span>/</span>
              <span className="text-accent">{service.title}</span>
            </nav>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              {business.name} · {business.locationShort}
            </span>
            <h1 className="mt-2 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85">
              {service.short}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#service-estimate"
                className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
              >
                Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </a>
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3.5 text-sm font-bold backdrop-blur transition-colors hover:bg-primary-foreground/20"
              >
                <Phone className="h-4 w-4" strokeWidth={2.6} /> {business.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Overview + items + benefits */}
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              Overview
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {service.title} in Suring &amp; nearby
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {service.description}
            </p>
            <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.2)]">
              <h3 className="font-display text-lg font-bold text-foreground">Examples include</h3>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {service.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="overflow-hidden rounded-3xl border border-border shadow-[0_24px_60px_-30px_rgba(0,0,0,0.4)]">
              <div className="aspect-[4/3] w-full">
                <ServiceVisual slug={service.slug} />
              </div>
            </div>
            <div className="mt-6 rounded-2xl bg-primary p-6 text-primary-foreground">
              <h3 className="font-display text-lg font-bold">What to expect</h3>
              <ul className="mt-4 space-y-2.5">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-sm font-semibold">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-secondary/60 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              <HelpCircle className="h-3.5 w-3.5" /> {service.title} FAQs
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Common questions
            </h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {service.faqs.map((f, i) => (
              <Reveal key={i} delay={i * 50}>
                <details className="group rounded-xl border border-border bg-card p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-foreground">
                    {f.q}
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-secondary text-accent transition-transform group-open:rotate-45">
                      <span className="text-lg leading-none">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Estimate CTA */}
      <section className="bg-background py-16 lg:py-24" id="service-estimate">
        <div className="mx-auto max-w-xl px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              Request an Estimate
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Ready to get started?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Tell us about your project and we'll provide a free, no-obligation estimate.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-8">
            <EstimateForm defaultWhat={service.title} />
          </Reveal>
        </div>
      </section>

      {/* Other services */}
      <section className="bg-secondary/60 py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Explore our other services
            </h2>
          </Reveal>
          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
            {other.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-24px_rgba(0,0,0,0.3)]"
              >
                <p className="font-display text-sm font-bold text-foreground">{s.title}</p>
                <p className="mt-1 line-clamp-3 text-xs text-muted-foreground">{s.short}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                  Learn More{" "}
                  <ArrowRight
                    className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2.4}
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
