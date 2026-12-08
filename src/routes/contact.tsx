import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Mail, MessageSquare, Clock } from "lucide-react";
import { business, hours } from "@/lib/business";
import { pageHead } from "@/lib/seo";
import { titles } from "@/lib/seo-copy";
import { Reveal } from "@/components/reveal";
import { EstimateForm } from "@/components/estimate-form";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: titles.contact,
      description: `Request a free junk removal estimate from ${business.name} in Suring, WI. Call or text ${business.phone}, or send your details and we'll get back to you.`,
      path: "/contact",
    }),
  component: Contact,
});

function Contact() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Contact Us"
        title="Get in Touch With JP Services"
        text="Have questions about our services or need an estimate for your removal project? Contact us by phone, text, email, or the form below. We'll discuss your needs and help coordinate the next steps."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              How to Reach Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Request a free estimate
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Submit the form and we'll follow up, or call or text us directly to discuss your
              project.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/15 text-accent">
                  <Phone className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Call us
                  </p>
                  <a
                    href={business.phoneHref}
                    className="text-base font-bold text-foreground hover:text-primary"
                  >
                    {business.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/15 text-accent">
                  <MessageSquare className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Text us
                  </p>
                  <a
                    href={business.smsHref}
                    className="text-base font-bold text-foreground hover:text-primary"
                  >
                    {business.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/15 text-accent">
                  <Mail className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Email
                  </p>
                  <a
                    href={business.emailHref}
                    className="break-all text-base font-bold text-foreground hover:text-primary"
                  >
                    {business.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/15 text-accent">
                  <MapPin className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Service area
                  </p>
                  <p className="text-base font-bold text-foreground">
                    Based in {business.locationLong}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Oconto County &amp; select nearby communities
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/15 text-accent">
                  <Clock className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Hours (Central Time)
                  </p>
                  {hours.map((h) => (
                    <p key={h.label} className="text-sm font-bold text-foreground">
                      {h.short}: {h.display}
                    </p>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-5 px-1 text-xs leading-relaxed text-muted-foreground">
              {business.name} is a mobile service — we come to you. We'll confirm access details
              when you reach out.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <EstimateForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
