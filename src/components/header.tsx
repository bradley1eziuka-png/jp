import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, MessageSquare, ChevronDown } from "lucide-react";
import { business } from "@/lib/business";
import { services } from "@/lib/services";
import { Logo } from "@/components/logo";
import { galleryEnabled } from "@/lib/gallery";
import { reviewsEnabled } from "@/lib/reviews";

const navItems = [
  { label: "How It Works", to: "/how-it-works" },
  { label: "About", to: "/about" },
  { label: "Service Area", to: "/service-area" },
  // Hidden until authentic photos / reviews exist (see src/lib/gallery.ts, reviews.ts)
  ...(galleryEnabled ? [{ label: "Gallery", to: "/gallery" }] : []),
  ...(reviewsEnabled ? [{ label: "Reviews", to: "/reviews" }] : []),
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={[
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-background/90 border-b border-border shadow-[0_8px_30px_-15px_rgba(0,0,0,0.18)] backdrop-blur-xl"
          : "bg-background/70 border-b border-transparent backdrop-blur-md",
      ].join(" ")}
    >
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between gap-4 px-4 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0"
          aria-label={`${business.name} home`}
        >
          <Logo className="h-16 w-auto" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          <ServicesDropdown open={servicesOpen} onOpenChange={setServicesOpen} />
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={business.phoneHref}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
          >
            <Phone className="h-4 w-4 text-accent" strokeWidth={2.4} />
            <span>{business.phone}</span>
          </a>
          <Link
            to="/contact"
            className="btn-accent inline-flex items-center justify-center px-4 py-2.5 text-sm"
          >
            Get a Free Estimate
          </Link>
        </div>

        {/* Mobile: call + menu */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={business.phoneHref}
            aria-label={`Call ${business.name}`}
            className="flex h-10 items-center gap-2 rounded-lg bg-accent px-3 text-sm font-bold text-accent-foreground shadow-sm"
          >
            <Phone className="h-4 w-4" strokeWidth={2.6} />
            <span>Call</span>
          </a>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-secondary"
          >
            <Menu className="h-5 w-5" strokeWidth={2.2} />
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-background shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5"
                aria-label={`${business.name} home`}
              >
                <Logo className="h-12 w-auto" />
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-lg border border-border text-foreground"
              >
                <X className="h-5 w-5" strokeWidth={2.2} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <p className="px-1 pb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                Services
              </p>
              <div className="grid grid-cols-1 gap-1 pb-4">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
              <div className="h-px bg-border" />
              <div className="grid grid-cols-1 gap-1 pt-4">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="border-t border-border p-5">
              <a
                href={business.phoneHref}
                className="mb-2 flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm font-bold text-foreground"
              >
                <Phone className="h-4 w-4 text-accent" strokeWidth={2.4} />
                {business.phone}
              </a>
              <a
                href={business.smsHref}
                className="mb-3 flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm font-bold text-foreground"
              >
                <MessageSquare className="h-4 w-4 text-accent" strokeWidth={2.4} />
                Text us
              </a>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="btn-accent flex items-center justify-center px-4 py-3 text-sm"
              >
                Get a Free Estimate
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function ServicesDropdown({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  return (
    <div
      className="relative"
      onMouseEnter={() => onOpenChange(true)}
      onMouseLeave={() => onOpenChange(false)}
    >
      <Link
        to="/services"
        className="flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        activeProps={{ className: "text-foreground" }}
      >
        Services
        <ChevronDown
          className={["h-3.5 w-3.5 transition-transform", open ? "rotate-180" : ""].join(" ")}
          strokeWidth={2.4}
        />
      </Link>
      {open && (
        <div className="absolute left-1/2 top-full z-50 w-[min(92vw,380px)] -translate-x-1/2 pt-2">
          <div className="grid grid-cols-1 gap-1 rounded-2xl border border-border bg-popover p-2.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.30)]">
            {services.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-secondary"
              >
                <p className="text-sm font-semibold text-foreground">{s.title}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
