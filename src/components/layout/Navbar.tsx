"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { mainNav } from "@/lib/nav";
import { site, whatsappLink } from "@/lib/site";
import { Icon } from "@/components/icons";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Home hero is dark → navbar starts transparent with light text.
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxe ${
        overHero
          ? "bg-transparent py-5"
          : "bg-cream/95 py-3 shadow-[0_1px_0_rgba(26,26,26,0.06)] backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-container items-center justify-between px-6 md:px-10">
        <Logo variant={overHero ? "light" : "dark"} />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {mainNav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative font-sans text-[13px] uppercase tracking-luxe transition-colors duration-300 ${
                  overHero
                    ? "text-cream/90 hover:text-gold"
                    : "text-charcoal-muted hover:text-charcoal"
                } ${active ? "!text-gold" : ""}`}
              >
                {item.label}
                {active && (
                  <span className="absolute -bottom-1.5 left-0 h-px w-full bg-gold" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappLink(
              "Hi Falodi Makeover, I'd like to book an appointment.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-gold px-5 py-2.5 font-sans text-[12px] uppercase tracking-luxe text-charcoal transition-colors hover:bg-gold-dark md:inline-flex"
          >
            <Icon name="whatsapp" className="h-4 w-4" />
            Book Now
          </a>

          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className={`lg:hidden ${overHero ? "text-cream" : "text-charcoal"}`}
          >
            <Icon name="menu" className="h-7 w-7" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${open ? "" : "pointer-events-none"}`}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-charcoal/50 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-cream px-8 py-6 shadow-2xl transition-transform duration-400 ease-luxe ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <Logo variant="dark" monogramOnly />
            <button aria-label="Close menu" onClick={() => setOpen(false)}>
              <Icon name="close" className="h-7 w-7 text-charcoal" />
            </button>
          </div>
          <nav className="mt-10 flex flex-col gap-1">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-charcoal/10 py-4 font-serif text-2xl text-charcoal transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3 pt-8">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-sans text-[13px] uppercase tracking-luxe text-charcoal"
            >
              <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp Us
            </a>
            <a
              href={`tel:${site.phoneE164}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/30 px-6 py-3.5 font-sans text-[13px] uppercase tracking-luxe text-charcoal"
            >
              <Icon name="phone" className="h-4 w-4" /> {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
