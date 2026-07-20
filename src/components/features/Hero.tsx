"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Logo } from "@/components/Logo";
import { LinkButton } from "@/components/ui/Button";
import { site, whatsappLink } from "@/lib/site";
import { Icon } from "@/components/icons";

export function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      // Entrance
      gsap.from(contentRef.current?.children ?? [], {
        opacity: 0,
        y: 40,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.15,
        delay: 0.2,
      });

      // Subtle parallax on scroll
      if (!prefersReduced && bgRef.current) {
        const onScroll = () => {
          const y = window.scrollY;
          gsap.to(bgRef.current, {
            y: y * 0.35,
            scale: 1 + y * 0.0002,
            duration: 0.6,
            ease: "power2.out",
            overwrite: true,
          });
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      {/* Background image (parallax) */}
      <div
        ref={bgRef}
        className="absolute inset-0 -z-10 scale-110 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2000&q=80')",
        }}
      />
      {/* Video placeholder note: swap the div above for a <video> tag with a
          poster to enable a full-bleed background video. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/70 via-charcoal/55 to-charcoal/80" />

      <div
        ref={contentRef}
        className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center"
      >
        <Logo variant="light" href={null} className="mb-8 scale-110" />

        <span className="inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-wide2 text-gold">
          <span className="h-px w-8 bg-gold" />
          Beauty Parlour &amp; Academy · Kota
          <span className="h-px w-8 bg-gold" />
        </span>

        <h1 className="mt-6 font-serif text-4xl leading-[1.1] text-cream sm:text-5xl md:text-6xl lg:text-[68px]">
          Where Beauty Meets Artistry
        </h1>

        <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-cream/80 md:text-lg">
          Premium bridal &amp; HD makeovers and professional, certified beauty
          courses — crafted with elegance in the heart of Kota, Rajasthan.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <LinkButton
            href={whatsappLink(
              "Hi Falodi Makeover, I'd like to book a makeover appointment.",
            )}
            variant="gold"
            size="lg"
          >
            <Icon name="whatsapp" className="h-4 w-4" /> Book a Makeover
          </LinkButton>
          <LinkButton href="/academy" variant="ghost" size="lg">
            Explore Academy Courses
          </LinkButton>
        </div>

        <a
          href={`tel:${site.phoneE164}`}
          className="mt-8 inline-flex items-center gap-2 font-sans text-sm text-cream/70 transition-colors hover:text-gold"
        >
          <Icon name="phone" className="h-4 w-4" /> {site.phoneDisplay}
        </a>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex h-11 w-7 items-start justify-center rounded-full border border-cream/40 p-1.5">
          <span className="h-2 w-1 animate-bounce rounded-full bg-gold" />
        </div>
      </div>
    </section>
  );
}
