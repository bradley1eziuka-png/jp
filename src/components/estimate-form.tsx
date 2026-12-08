import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, ArrowRight, AlertTriangle } from "lucide-react";
import { business } from "@/lib/business";
import { services } from "@/lib/services";

// Service options come from the service catalog so the form never drifts from the site.
const whatOptions = [...services.map((s) => s.title), "Other / Not Sure"];

interface EstimateFormProps {
  variant?: "hero" | "inline";
  title?: string;
  subtitle?: string;
  defaultWhat?: string;
}

type Status = "idle" | "submitting" | "success" | "error";

export function EstimateForm({
  variant = "inline",
  title = "Get a Free Estimate",
  subtitle = "Tell us about your removal needs, and we'll provide a free, no-obligation estimate.",
  defaultWhat,
}: EstimateFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [what, setWhat] = useState(defaultWhat ?? "");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    // Honeypot: real visitors never fill this hidden field.
    if (data["company"]) {
      setStatus("success");
      return;
    }

    // No lead destination is configured yet (see business.formEndpoint in
    // src/lib/business.ts). Never show a false "success" — send people to
    // call or text instead.
    if (!business.formEndpoint) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(business.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...data,
          business: business.name,
          source: "website-estimate-form",
        }),
      });
      if (!res.ok) throw new Error(`Form endpoint responded ${res.status}`);
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className={[
          "flex flex-col items-center justify-center rounded-2xl border border-border bg-card text-center shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)]",
          variant === "hero" ? "p-8 lg:p-10" : "p-8 lg:p-12",
        ].join(" ")}
      >
        <div className="grid h-14 w-14 place-items-center rounded-full bg-accent/15 text-accent">
          <CheckCircle2 className="h-8 w-8" strokeWidth={2.2} />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-foreground">Request received!</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Thanks for reaching out. {business.name} will follow up with you to discuss your removal
          needs and available scheduling options.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setWhat("");
          }}
          className="mt-5 text-sm font-semibold text-accent hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div
      className={[
        "rounded-2xl border border-border bg-card shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)]",
        variant === "hero" ? "p-6 lg:p-7" : "p-7 lg:p-9",
      ].join(" ")}
    >
      <div className="mb-5">
        <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
      </div>
      <form onSubmit={onSubmit} className="grid grid-cols-1 gap-3.5">
        {/* Honeypot (hidden from people, catches bots) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="est-company">Company</label>
          <input id="est-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <Field label="Full Name" htmlFor="est-name" required>
          <input
            id="est-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className={inputClass}
          />
        </Field>
        <Field label="Phone Number" htmlFor="est-phone" required>
          <input
            id="est-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="(920) 555-0123"
            className={inputClass}
          />
        </Field>
        <Field label="Email" htmlFor="est-email" optional>
          <input
            id="est-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
          />
        </Field>
        <Field label="City or ZIP Code" htmlFor="est-location" required>
          <input
            id="est-location"
            name="location"
            type="text"
            required
            autoComplete="postal-code"
            placeholder="e.g. Suring or 54174"
            className={inputClass}
          />
        </Field>
        <Field label="Service Needed" htmlFor="est-what" required>
          <select
            id="est-what"
            name="what"
            required
            value={what}
            onChange={(e) => setWhat(e.target.value)}
            className={[inputClass, "appearance-none bg-card"].join(" ")}
          >
            <option value="" disabled>
              Select an option…
            </option>
            {whatOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Project Details" htmlFor="est-details" optional>
          <textarea
            id="est-details"
            name="details"
            rows={3}
            placeholder="Tell us about the items, debris, or structure you need removed and your preferred timeframe."
            className={[inputClass, "resize-none"].join(" ")}
          />
        </Field>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-accent mt-1 flex items-center justify-center gap-2 px-5 py-3 text-sm disabled:opacity-80"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2.4} /> Sending…
            </>
          ) : (
            <>
              Request My Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </>
          )}
        </button>
        {status === "error" && (
          <div
            role="alert"
            className="flex gap-2.5 rounded-lg border border-border bg-secondary p-3.5 text-[13px] leading-relaxed text-foreground"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.4} />
            <p>
              {business.formEndpoint
                ? "We couldn't send your request just now. "
                : "Online requests aren't available yet, so your details were not sent. "}
              Please call{" "}
              <a href={business.phoneHref} className="font-bold underline">
                {business.phone}
              </a>{" "}
              or{" "}
              <a href={business.smsHref} className="font-bold underline">
                text us
              </a>{" "}
              and we'll get you a free estimate.
            </p>
          </div>
        )}
        <p className="text-center text-xs font-semibold tracking-wide text-muted-foreground">
          Free • No Obligation
        </p>
      </form>
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-input bg-card px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/30";

function Field({
  label,
  htmlFor,
  required,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-[13px] font-semibold text-foreground">
        {label}
        {required && <span className="ml-1 text-accent">*</span>}
        {optional && (
          <span className="ml-1.5 text-[11px] font-medium text-muted-foreground">(optional)</span>
        )}
      </span>
      {children}
    </label>
  );
}
