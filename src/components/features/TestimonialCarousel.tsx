"use client";

import { useEffect, useState } from "react";
import type { Testimonial } from "@/data/testimonials";
import { Icon } from "@/components/icons";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1 text-gold">
      {Array.from({ length: count }).map((_, i) => (
        <Icon key={i} name="star" className="h-4 w-4 fill-gold" />
      ))}
    </div>
  );
}

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 6000);
    return () => clearInterval(id);
  }, [paused, items.length]);

  const go = (dir: number) =>
    setIndex((i) => (i + dir + items.length) % items.length);

  return (
    <div
      className="relative mx-auto max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-luxe"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {items.map((t, i) => (
            <figure
              key={i}
              className="w-full shrink-0 px-2 text-center"
              aria-hidden={i !== index}
            >
              <div className="mb-6 flex justify-center">
                <Stars count={t.rating} />
              </div>
              <blockquote className="font-serif text-xl leading-relaxed text-charcoal md:text-[26px] md:leading-[1.5]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8">
                <div className="font-sans text-sm font-semibold uppercase tracking-luxe text-charcoal">
                  {t.name}
                </div>
                <div className="mt-1 font-sans text-[13px] text-charcoal-muted">
                  {t.role}
                  <span className="mx-2 text-gold">•</span>
                  <span className="capitalize text-gold-dark">{t.type}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-6">
        <button
          aria-label="Previous testimonial"
          onClick={() => go(-1)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition-colors hover:border-gold hover:text-gold"
        >
          <Icon name="arrowRight" className="h-5 w-5 rotate-180" />
        </button>
        <div className="flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-8 bg-gold" : "w-1.5 bg-charcoal/20"
              }`}
            />
          ))}
        </div>
        <button
          aria-label="Next testimonial"
          onClick={() => go(1)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition-colors hover:border-gold hover:text-gold"
        >
          <Icon name="arrowRight" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
