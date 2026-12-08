import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Home,
  MessagesSquare,
  Mail,
  Clock,
  MapPin,
  Quote,
  Star,
  Check,
} from "lucide-react";
import { business, hours } from "@/lib/business";
import { services } from "@/lib/services";
import { heroImage } from "@/lib/images";
import { reviews, reviewsEnabled } from "@/lib/reviews";
import { galleryEnabled, beforeAfterPairs } from "@/lib/gallery";
import { homeTitle, homeDescription } from "@/lib/seo-copy";
import { pageHead } from "@/lib/seo";
import { EstimateForm } from "@/components/estimate-form";
import { Reveal } from "@/components/reveal";
import { BeforeAfter } from "@/components/before-after";
import { Logo } from "@/components/logo";
import { ServiceVisual } from "@/components/service-visual";

export const Route = createFileRoute("/")({
  head: () => pageHead({ title: homeTitle, description: homeDescription, path: "/" }),
  component: Index,
});

const trustStrip = [
  {
    icon: Home,
    title: "Locally Owned & Operated",
    text: "Proudly based in Suring, Wisconsin.",
  },
  {
    icon: MessagesSquare,
    title: "Clear Communication",
    text: "Responsive, straightforward service from estimate to completion.",
  },
  {
    icon: BadgeCheck,
    title: "Free Estimates",
    text: "Transparent pricing with no obligation.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Scheduling",
    text: "Evening and weekend availability.",
  },
];

const steps = [
  {
    n: "01",
    title: "Request an Estimate",
    text: "Contact us by phone, text, or our online estimate form. Provide a few details about your removal needs and location.",
  },
  {
    n: "02",
    title: "Receive Your Quote",
    text: "We'll review your project, provide a straightforward estimate, and coordinate a convenient time for removal.",
  },
  {
    n: "03",
    title: "Professional Removal",
    text: "We arrive at the scheduled time, handle the lifting and hauling, and remove the agreed-upon items from your property.",
  },
];

function Index() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <TrustStrip />
      <ServicesSection />
      <HowItWorks />
      {galleryEnabled && <GallerySection />}
      <WhyChooseUs />
      {reviewsEnabled && <ReviewsSection />}
      <FAQSection />
      <FinalCTA />
      <ContactSection />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-primary">
      {/* background image with overlay */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImage}
          alt="Pile of renovation debris outside a residential home (illustrative image)"
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
      </div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-8 px-4 py-10 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">
        {/* Left */}
        <div className="lg:col-span-7">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              <MapPin className="h-3.5 w-3.5 shrink-0" /> Suring, WI &amp; Surrounding Communities
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 max-w-2xl font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-primary-foreground sm:text-5xl lg:text-[3.4rem]">
              Professional Junk Removal in Suring, WI
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-3 font-display text-xl font-bold text-accent sm:text-2xl">
              Reliable Service. Fair Pricing.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/85">
              Locally owned and operated by Jace Powell, JP Services provides dependable junk
              removal, renovation debris hauling, and small shed removal throughout Suring and
              Northeastern Wisconsin. We handle the heavy lifting with efficient service, fair
              pricing, and clear communication.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#estimate"
                className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
              >
                Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </a>
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 px-6 py-3.5 text-sm font-bold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/20"
              >
                <Phone className="h-4 w-4" strokeWidth={2.6} /> Call {business.phone}
              </a>
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-x-1.5 text-sm text-primary-foreground/75">
              <Mail className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.2} />
              Or email us at{" "}
              <a
                href={business.emailHref}
                className="break-all font-semibold text-primary-foreground underline decoration-primary-foreground/30 underline-offset-4 hover:decoration-accent"
              >
                {business.email}
              </a>
            </p>
          </Reveal>
        </div>

        {/* Right — form */}
        <div className="lg:col-span-5" id="estimate">
          <Reveal delay={120} className="lg:pl-2">
            <EstimateForm variant="hero" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-px overflow-hidden px-0 sm:grid-cols-4 lg:px-8">
        {trustStrip.map((t) => (
          <div key={t.title} className="flex items-start gap-3 px-4 py-6 lg:px-6 lg:py-7">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
              <t.icon className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">{t.title}</p>
              <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{t.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Our Services
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Comprehensive Junk Removal &amp; Hauling Services
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            JP Services provides convenient removal solutions for homeowners and property owners
            throughout Suring and surrounding communities. Whether you're clearing unwanted
            household items, cleaning up after a renovation, or removing an old shed, we're here to
            help.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60} as="article">
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_8px_30px_-18px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.35)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                  <ServiceVisual
                    slug={s.slug}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-foreground">{s.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {s.short}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                    Learn More{" "}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2.4}
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="bg-secondary/60 py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            How It Works
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            A Simple, Hassle-Free Removal Process
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="relative h-full rounded-2xl border border-border bg-card p-7 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.2)]">
                <span className="font-display text-5xl font-extrabold text-primary/15">{s.n}</span>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <a
            href="#estimate"
            className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
          >
            Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

// Hidden until authentic before/after photos exist (see src/lib/gallery.ts).
function GallerySection() {
  const pair = beforeAfterPairs[0];
  if (!pair) return null;
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            See the Difference
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            From Cluttered to Clear
          </h2>
        </Reveal>

        <Reveal className="mx-auto mt-10 max-w-4xl">
          <BeforeAfter beforeSrc={pair.before} afterSrc={pair.after} alt={pair.alt} />
        </Reveal>

        <Reveal className="mt-6 flex justify-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
          >
            View the full gallery <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

const whyItems = [
  {
    title: "Free, No-Obligation Estimates",
    text: "Receive a clear estimate before committing to your removal project.",
  },
  {
    title: "Prompt & Dependable Service",
    text: "We work efficiently and respect your time and property.",
  },
  {
    title: "Fair, Transparent Pricing",
    text: "Estimates are based on the specific requirements of your project.",
  },
  {
    title: "Responsive Communication",
    text: "Stay informed throughout the scheduling and removal process.",
  },
  {
    title: "Locally Owned & Operated",
    text: "Work directly with a local business committed to serving its community.",
  },
];

function WhyChooseUs() {
  return (
    <section className="bg-primary py-16 text-primary-foreground lg:py-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl border border-primary-foreground/15 bg-background p-8 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.5)]">
            <Logo className="h-full max-h-[85%] w-auto" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Why Choose JP Services
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Dependable Local Service You Can Count On
          </h2>
          <p className="mt-4 text-base leading-relaxed text-primary-foreground/80">
            We believe junk removal should be straightforward, affordable, and convenient. As a
            locally owned business, we prioritize dependable service, honest communication, and
            customer satisfaction.
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-3">
            {whyItems.map((p) => (
              <li
                key={p.title}
                className="flex items-start gap-3 rounded-xl bg-primary-foreground/10 px-4 py-3.5"
              >
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span>
                  <span className="block text-sm font-bold">{p.title}</span>
                  <span className="mt-0.5 block text-[13px] leading-relaxed text-primary-foreground/75">
                    {p.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <a
              href="#estimate"
              className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
            >
              Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Hidden until verified reviews exist (see src/lib/reviews.ts). Renders real data only.
function ReviewsSection() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Customer Experience
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            What Customers Say
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.slice(0, 3).map((r, i) => (
            <Reveal key={r.name + i} delay={i * 80}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                <Quote className="h-7 w-7 text-accent/40" strokeWidth={2} />
                {r.rating ? (
                  <div className="mt-3 flex gap-0.5 text-accent">
                    {Array.from({ length: r.rating }).map((_, k) => (
                      <Star key={k} className="h-4 w-4 fill-accent" strokeWidth={0} />
                    ))}
                  </div>
                ) : null}
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {r.text}
                </blockquote>
                <figcaption className="mt-5 border-t border-border pt-4 text-sm">
                  <p className="font-semibold text-foreground">{r.name}</p>
                  {r.source && <p className="text-xs text-muted-foreground">{r.source}</p>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 text-center">
          <Link
            to="/reviews"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
          >
            See all reviews <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "What types of junk do you remove?",
    a: "JP Services removes unwanted furniture, mattresses, household clutter, renovation debris, and other accepted non-hazardous items. We also offer small shed removal. If you're unsure about a particular item, contact us and we'll confirm whether we can take it.",
  },
  {
    q: "Do you offer free estimates?",
    a: "Yes. We provide free, no-obligation estimates for junk removal, renovation debris removal, and small shed removal in Suring and surrounding communities.",
  },
  {
    q: "How much does junk removal cost?",
    a: "Pricing depends on the type and amount of material, accessibility, and the specific requirements of your project. Contact us for a personalized estimate.",
  },
  {
    q: "What areas do you serve?",
    a: "We are based in Suring, Wisconsin, and serve all of Oconto County along with select communities in Brown, Shawano, and Forest counties. Not sure if we serve your location? Give us a call.",
  },
  {
    q: "Do you remove renovation debris?",
    a: "Yes. We remove accepted renovation debris, including scrap wood, drywall, flooring, old cabinets, and other remodeling materials. Contact us to confirm that your materials qualify.",
  },
  {
    q: "Can you remove an old shed?",
    a: "Yes, we offer small shed removal. Share the shed's approximate size, condition, and location on your property, and we'll discuss your project and provide an estimate.",
  },
  {
    q: "How do I schedule a junk removal service?",
    a: "Call or text (920) 595-0229, or request a free estimate through our website. We'll discuss your project and coordinate a convenient time for removal.",
  },
  {
    q: "What are your business hours?",
    a: "We're available Monday through Thursday from 4:30 PM to 9:00 PM and Friday through Sunday from 8:00 AM to 9:00 PM (Central Time).",
  },
];

function FAQSection() {
  return (
    <section className="bg-secondary/60 py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <Reveal className="text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">FAQ</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </Reveal>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={i} delay={i * 40}>
              <details className="group rounded-xl border border-border bg-card p-5 transition-colors open:shadow-[0_10px_30px_-22px_rgba(0,0,0,0.3)]">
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
  );
}

function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-primary py-16 text-primary-foreground lg:py-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary via-[#173a20] to-[#2f5a24]" />
      <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Request Your Free Junk Removal Estimate
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/85">
            From unwanted furniture to renovation debris and small sheds, JP Services is ready to
            help. Contact us today for dependable removal services in Suring and surrounding
            communities.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="#estimate"
              className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
            >
              Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
            </a>
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3.5 text-sm font-bold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/20"
            >
              <Phone className="h-4 w-4" strokeWidth={2.6} /> Call {business.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactSection() {
  const rows = [
    {
      icon: Phone,
      label: "Phone",
      value: business.phone,
      href: business.phoneHref,
      hint: "Call or text",
    },
    { icon: Mail, label: "Email", value: business.email, href: business.emailHref },
    { icon: MapPin, label: "Location", value: business.locationLong },
  ];
  return (
    <section className="bg-background py-16 lg:py-24" id="contact-estimate">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              Contact Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Get in Touch With JP Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Have questions about our services or need an estimate for your removal project?
              Contact us by phone, text, email, or the form below. We'll discuss your needs and help
              coordinate the next steps.
            </p>
            <div className="mt-6 space-y-3">
              {rows.map((r) => (
                <div
                  key={r.label}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
                    <r.icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {r.label}
                      {r.hint ? ` · ${r.hint}` : ""}
                    </p>
                    {r.href ? (
                      <a
                        href={r.href}
                        className="break-all text-base font-bold text-foreground hover:text-primary"
                      >
                        {r.value}
                      </a>
                    ) : (
                      <p className="text-base font-bold text-foreground">{r.value}</p>
                    )}
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
                  <Clock className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Business Hours (Central Time)
                  </p>
                  {hours.map((h) => (
                    <p key={h.label} className="text-sm font-bold text-foreground">
                      {h.label.replace(" – ", "–")}: {h.display}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <EstimateForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
