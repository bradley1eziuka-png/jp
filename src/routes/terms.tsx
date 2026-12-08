import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { pageHead } from "@/lib/seo";
import { titles } from "@/lib/seo-copy";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead({
      title: titles.terms,
      description: `Terms of Service for ${business.name} junk removal in Suring, WI.`,
      path: "/terms",
    }),
  component: Terms,
});

function Terms() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        text={`The terms that apply to using ${business.name}.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-muted-foreground lg:px-8">
          <p>
            {/* OWNER-REVIEW: general-purpose terms, not reviewed by a lawyer. Confirm estimates, cancellation, liability, and accepted-materials language. */}
            These terms govern your use of this website and the services offered by {business.name}.
          </p>
          <Block title="Estimates">
            Estimates provided through this site are based on the details you share. Final pricing
            may vary based on the amount and type of items, access conditions, and the scope of the
            job.
          </Block>
          <Block title="Scheduling">
            Pickup times are arranged by mutual agreement. We'll work with you to find a convenient
            time; appointments are subject to availability.
          </Block>
          <Block title="What We May Decline">
            We do not handle hazardous, restricted, or regulated materials. Please inform us in
            advance about anything unusual so we can advise you on the right disposal path.
          </Block>
          <Block title="Website Use">
            You agree to provide accurate information when requesting an estimate and not to misuse
            this site or its forms.
          </Block>
          <Block title="Contact">
            Questions? Call or text us at{" "}
            <a href={business.phoneHref} className="font-semibold text-accent">
              {business.phone}
            </a>{" "}
            or email{" "}
            <a href={business.emailHref} className="font-semibold text-accent">
              {business.email}
            </a>
            .
          </Block>
        </div>
      </section>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-lg font-bold text-foreground">{title}</h2>
      <p className="mt-2">{children}</p>
    </div>
  );
}
