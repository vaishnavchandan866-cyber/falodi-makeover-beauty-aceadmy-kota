"use client";

import { useEffect, useState } from "react";
import {
  galleryCategories,
  type GalleryImage,
} from "@/data/gallery";
import { Icon } from "@/components/icons";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [filter, setFilter] = useState<string>("All");
  const [active, setActive] = useState<number | null>(null);

  const filtered =
    filter === "All"
      ? images
      : images.filter((img) => img.category === filter);

  const filters = ["All", ...galleryCategories];

  // keyboard navigation for the lightbox
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight")
        setActive((i) => (i === null ? i : (i + 1) % filtered.length));
      if (e.key === "ArrowLeft")
        setActive((i) =>
          i === null ? i : (i - 1 + filtered.length) % filtered.length,
        );
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, filtered.length]);

  return (
    <div>
      {/* Filters */}
      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => {
              setFilter(f);
              setActive(null);
            }}
            className={`rounded-full px-5 py-2.5 font-sans text-[12px] uppercase tracking-luxe transition-all duration-300 ${
              filter === f
                ? "bg-charcoal text-cream"
                : "border border-charcoal/20 text-charcoal-muted hover:border-gold hover:text-gold-dark"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Masonry */}
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {filtered.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setActive(i)}
            className="group relative block w-full overflow-hidden rounded-2xl break-inside-avoid"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="p-5 text-left">
                <span className="rounded-full bg-gold px-3 py-1 font-sans text-[10px] uppercase tracking-luxe text-charcoal">
                  {img.category}
                </span>
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {active !== null && filtered[active] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/95 p-4"
          onClick={() => setActive(null)}
        >
          <button
            aria-label="Close"
            className="absolute right-5 top-5 text-cream/80 transition-colors hover:text-gold"
            onClick={() => setActive(null)}
          >
            <Icon name="close" className="h-8 w-8" />
          </button>
          <button
            aria-label="Previous"
            className="absolute left-4 text-cream/70 transition-colors hover:text-gold md:left-10"
            onClick={(e) => {
              e.stopPropagation();
              setActive((i) =>
                i === null ? i : (i - 1 + filtered.length) % filtered.length,
              );
            }}
          >
            <Icon name="arrowRight" className="h-9 w-9 rotate-180" />
          </button>
          <figure
            className="max-h-[85vh] max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={filtered[active].src}
              alt={filtered[active].alt}
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
            <figcaption className="mt-4 text-center font-sans text-sm text-cream/70">
              {filtered[active].alt}
            </figcaption>
          </figure>
          <button
            aria-label="Next"
            className="absolute right-4 text-cream/70 transition-colors hover:text-gold md:right-10"
            onClick={(e) => {
              e.stopPropagation();
              setActive((i) =>
                i === null ? i : (i + 1) % filtered.length,
              );
            }}
          >
            <Icon name="arrowRight" className="h-9 w-9" />
          </button>
        </div>
      )}
    </div>
  );
}
