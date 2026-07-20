"use client";

import { site, whatsappLink } from "@/lib/site";
import { Icon } from "@/components/icons";

/** Sticky floating WhatsApp button — present on every page, bottom-right. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(
        "Hi Falodi Makeover, I found you online and would like to know more.",
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${site.name} on WhatsApp`}
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-4 text-white shadow-xl transition-all duration-300 hover:pr-6 md:bottom-8 md:right-8"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
      <Icon name="whatsapp" className="relative h-7 w-7" />
      <span className="relative hidden max-w-0 overflow-hidden whitespace-nowrap font-sans text-sm font-medium tracking-wide transition-all duration-300 group-hover:max-w-[140px] md:inline-block group-hover:ml-1">
        Chat with us
      </span>
    </a>
  );
}
