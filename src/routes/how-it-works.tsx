import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ClipboardList, CalendarClock, Sparkles } from "lucide-react";
import { business } from "@/lib/business";
import { Reveal } from "@/components/reveal";
import { EstimateForm } from "@/components/estimate-form";
import { pageHead } from "@/lib/seo";
import { titles } from "@/lib/seo-copy";

export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead({
      title: titles.howItWorks,
      description: `See how ${business.name} makes junk removal simple in Suring, WI: request a free estimate, discuss your needs, and we haul it away.`,
      path: "/how-it-works",
    }),
  component: HowItWorks,
});

const steps = [
  {
    icon: ClipboardList,
    n: "01",
    title: "Request an Estimate",
    text: "Contact us by phone, text, or our online estimate form. Provide a few details about your removal needs and location.",
  },
  {
    icon: CalendarClock,
    n: "02",
    title: "Receive Your Quote",
    text: "We'll review your project, provide a straightforward estimate, and coordinate a convenient time for removal.",
  },
  {
    icon: Sparkles,
    n: "03",
    title: "Professional Removal",
    text: "We arrive at the scheduled time, handle the lifting and hauling, and remove the agreed-upon items from your property.",
  },
];

function HowItWorks() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="How It Works"
        title="A Simple, Hassle-Free Removal Process"
        text="JP Services keeps junk removal straightforward from start to finish. Here's what to expect when you work with us."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div className="relative h-full rounded-2xl border border-border bg-card p-7 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.25)]">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                      <s.icon className="h-6 w-6" strokeWidth={2.2} />
                    </span>
                    <span className="font-display text-4xl font-extrabold text-primary/15">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-foreground">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 rounded-2xl bg-primary p-8 text-center text-primary-foreground lg:p-12">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">Ready to get started?</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/80">
              Request a free estimate today, or call or text (920) 595-0229.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
              >
                Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-secondary/60 py-16 lg:py-24">
        <div className="mx-auto max-w-xl px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              Request an Estimate
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-foreground sm:text-3xl">
              Request your free estimate
            </h2>
          </Reveal>
          <Reveal delay={120} className="mt-8">
            <EstimateForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="bg-primary py-14 text-primary-foreground lg:py-20">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            {eyebrow}
          </span>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85">
            {text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
