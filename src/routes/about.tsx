import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone, BadgeCheck, MessagesSquare, Tag, Home, MapPin } from "lucide-react";
import { business } from "@/lib/business";
import { Reveal } from "@/components/reveal";
import { Logo } from "@/components/logo";
import { pageHead } from "@/lib/seo";
import { titles } from "@/lib/seo-copy";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: titles.about,
      description: `${business.name} is a locally owned, owner-operated junk removal business founded by ${business.owner} in Suring, Wisconsin. Honest communication, fair pricing, free estimates.`,
      path: "/about",
    }),
  component: About,
});

const perks = [
  {
    icon: BadgeCheck,
    title: "Free, No-Obligation Estimates",
    text: "Know what to expect before committing to a removal service.",
  },
  {
    icon: MessagesSquare,
    title: "Clear Communication",
    text: "From your initial estimate to the removal itself, we keep you informed.",
  },
  {
    icon: Tag,
    title: "Fair, Flexible Pricing",
    text: "Straightforward estimates based on your specific removal needs.",
  },
  {
    icon: Home,
    title: "Locally Owned & Operated",
    text: "Work directly with a local business that values its customers and community.",
  },
];

function About() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="About Us"
        title={`Meet ${business.name}`}
        text={`${business.name} is a locally owned, owner-operated junk removal business based in ${business.locationLong}, serving Oconto County and select nearby communities.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <div className="grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.4)]">
              <Logo className="h-full max-h-[88%] w-auto" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              <MapPin className="h-3.5 w-3.5" /> About {business.name}
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Local Service. Hard Work. Real Results.
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                JP Services is a locally owned junk removal business founded by {business.owner} in
                Suring, Wisconsin. Built on hard work, honest communication, and a commitment to
                helping our community, we make getting rid of unwanted items straightforward and
                affordable.
              </p>
              <p>
                Whether you're clearing out old furniture, cleaning up after a renovation, or
                removing an unwanted small shed, we approach every job with care and attention to
                detail.
              </p>
              <p>
                As an owner-operated business, we believe in treating customers fairly,
                communicating clearly, and making the entire removal process as easy as possible.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
              >
                Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </Link>
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-bold text-foreground transition-colors hover:bg-secondary"
              >
                <Phone className="h-4 w-4 text-accent" strokeWidth={2.4} /> {business.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-secondary/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              What You Can Expect
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              How we work
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.2)]">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent">
                    <p.icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
