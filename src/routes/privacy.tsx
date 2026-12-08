import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { pageHead } from "@/lib/seo";
import { titles } from "@/lib/seo-copy";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      title: titles.privacy,
      description: `Privacy Policy for ${business.name} junk removal in Suring, WI.`,
      path: "/privacy",
    }),
  component: Privacy,
});

function Privacy() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        text={`How ${business.name} handles your information.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="prose-muted mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-muted-foreground lg:px-8">
          <p>
            {/* OWNER-REVIEW: this policy is general-purpose language and has not been reviewed by a lawyer. */}
            This privacy policy explains how {business.name} collects, uses, and protects
            information you provide through this website.
          </p>
          <Block title="Information We Collect">
            When you request an estimate or contact us, we may collect your name, phone number,
            email, and details about the items or space you want cleared. We collect only what's
            needed to respond and schedule service.
          </Block>
          <Block title="How We Use Information">
            We use the information you share to respond to estimate requests, schedule pickups, and
            communicate with you about your service. We do not sell your information.
          </Block>
          <Block title="Cookies & Analytics">
            {/* OWNER-REVIEW: update if analytics, ad pixels, or call tracking are added later. */}
            This website does not currently use advertising or tracking cookies. If that changes, we
            will update this policy. You can disable cookies in your browser settings at any time.
          </Block>
          <Block title="Your Choices">
            You may decline to provide information, though that may limit our ability to schedule
            service. Contact us to request updates or removal of your information.
          </Block>
          <Block title="Contact">
            Questions about this policy? Call or text us at{" "}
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
