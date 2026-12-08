import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import { business, hours } from "@/lib/business";
import { services } from "@/lib/services";
import { Logo } from "@/components/logo";
import { galleryEnabled } from "@/lib/gallery";
import { reviewsEnabled } from "@/lib/reviews";

const linkClass = "text-sm text-primary-foreground/80 hover:text-accent transition-colors";
const headingClass = "text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/50";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-block" aria-label={`${business.name} home`}>
              <Logo className="h-24 w-auto" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              JP Services is a locally owned junk removal and hauling business based in Suring,
              Wisconsin, providing dependable service throughout Oconto County and surrounding
              communities.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5 font-semibold">
                <Phone className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.4} />
                <a href={business.phoneHref} className="hover:text-accent transition-colors">
                  {business.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.4} />
                <a
                  href={business.smsHref}
                  className="text-primary-foreground/85 hover:text-accent transition-colors"
                >
                  Text us
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.4} />
                <a
                  href={business.emailHref}
                  className="break-all text-primary-foreground/85 hover:text-accent transition-colors"
                >
                  {business.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-primary-foreground/85">
                <MapPin className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.4} />
                {business.locationLong}
              </li>
              <li className="flex items-start gap-2.5 text-primary-foreground/85">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.4} />
                <span className="space-y-0.5">
                  {hours.map((h) => (
                    <span key={h.label} className="block">
                      {h.short}: {h.display}
                    </span>
                  ))}
                  <span className="block text-xs text-primary-foreground/55">Central Time</span>
                </span>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-2">
            <h3 className={headingClass}>Services</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to="/services/$slug" params={{ slug: s.slug }} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service areas */}
          <div className="md:col-span-2">
            <h3 className={headingClass}>Service Areas</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              <li>
                <Link to="/service-area" className={linkClass}>
                  Suring, WI
                </Link>
              </li>
              <li>
                <Link to="/service-area" className={linkClass}>
                  Oconto County
                </Link>
              </li>
              <li>
                <Link to="/service-area" className={linkClass}>
                  Brown, Shawano &amp; Forest Counties (select areas)
                </Link>
              </li>
              <li>
                <Link to="/service-area" className={linkClass}>
                  Northeastern Wisconsin
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h3 className={headingClass}>Company</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              <li>
                <Link to="/how-it-works" className={linkClass}>
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/about" className={linkClass}>
                  About
                </Link>
              </li>
              {galleryEnabled && (
                <li>
                  <Link to="/gallery" className={linkClass}>
                    Gallery
                  </Link>
                </li>
              )}
              {reviewsEnabled && (
                <li>
                  <Link to="/reviews" className={linkClass}>
                    Reviews
                  </Link>
                </li>
              )}
              <li>
                <Link to="/contact" className={linkClass}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal + CTA */}
          <div className="md:col-span-2">
            <h3 className={headingClass}>Legal</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              <li>
                <Link to="/privacy" className={linkClass}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className={linkClass}>
                  Terms of Service
                </Link>
              </li>
            </ul>
            <Link
              to="/contact"
              className="btn-accent mt-5 inline-flex items-center justify-center px-4 py-2.5 text-sm"
            >
              Get a Free Estimate
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/55 sm:flex-row sm:items-center">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p>Junk removal in Suring, WI &amp; Northeastern Wisconsin.</p>
        </div>
      </div>
    </footer>
  );
}
