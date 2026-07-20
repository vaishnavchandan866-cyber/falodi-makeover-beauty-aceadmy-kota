import Link from "next/link";
import { Logo } from "@/components/Logo";
import { mainNav } from "@/lib/nav";
import { site, telLink, whatsappLink } from "@/lib/site";
import { Icon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      {/* Map + contact strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-container gap-0 px-0 md:grid-cols-2">
          <div className="px-6 py-14 md:px-10 md:py-16">
            <span className="inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-wide2 text-gold">
              <span className="h-px w-8 bg-gold" />
              Visit Us
            </span>
            <h3 className="mt-5 font-serif text-3xl md:text-4xl">
              Come say hello in Kota
            </h3>
            <ul className="mt-8 space-y-5 text-sm">
              <li className="flex gap-4">
                <Icon name="mapPin" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span className="text-cream/80">{site.address.full}</span>
              </li>
              <li className="flex gap-4">
                <Icon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <a href={telLink} className="text-cream/80 hover:text-gold">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-4">
                <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <div className="text-cream/80">
                  {site.hours.map((h) => (
                    <div key={h.day}>
                      <span className="text-cream">{h.day}:</span> {h.time}
                    </div>
                  ))}
                </div>
              </li>
            </ul>
            <div className="mt-8 flex gap-4">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-sans text-[12px] uppercase tracking-luxe text-charcoal hover:bg-gold-dark"
              >
                <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href={site.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-6 py-3 font-sans text-[12px] uppercase tracking-luxe text-cream hover:border-gold hover:text-gold"
              >
                <Icon name="mapPin" className="h-4 w-4" /> Directions
              </a>
            </div>
          </div>

          <div className="min-h-[320px] w-full">
            <iframe
              title={`Map to ${site.name}`}
              src={site.mapsEmbed}
              className="h-full min-h-[320px] w-full grayscale-[0.2]"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="mx-auto grid max-w-container gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div>
          <Logo variant="light" href={null} />
          <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed text-cream/70">
            {site.tagline}. Kota&apos;s trusted destination for premium
            makeovers and professional beauty education — where artistry,
            certification and glamour meet.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { name: "instagram", href: site.social.instagram },
              { name: "facebook", href: site.social.facebook },
              { name: "youtube", href: site.social.youtube },
            ].map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold"
              >
                <Icon name={s.name} className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-sans text-[12px] uppercase tracking-wide2 text-gold">
            Explore
          </h4>
          <ul className="mt-6 space-y-3">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-sans text-sm text-cream/70 transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-[12px] uppercase tracking-wide2 text-gold">
            Get in touch
          </h4>
          <ul className="mt-6 space-y-4 text-sm text-cream/70">
            <li className="flex items-start gap-3">
              <Icon name="mapPin" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {site.address.full}
            </li>
            <li>
              <a href={telLink} className="flex items-center gap-3 hover:text-gold">
                <Icon name="phone" className="h-4 w-4 text-gold" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 hover:text-gold"
              >
                <Icon name="mail" className="h-4 w-4 text-gold" />
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-container flex-col items-center justify-between gap-3 px-6 py-6 text-center md:flex-row md:px-10">
          <p className="font-sans text-xs text-cream/50">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="font-sans text-xs text-cream/50">
            Beauty Parlour &amp; Beauty Academy · Kota, Rajasthan
          </p>
        </div>
      </div>
    </footer>
  );
}
