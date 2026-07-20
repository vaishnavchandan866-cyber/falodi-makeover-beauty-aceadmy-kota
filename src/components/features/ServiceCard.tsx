import type { Service } from "@/data/services";
import { Icon } from "@/components/icons";
import { whatsappLink } from "@/lib/site";

/** Compact preview card (Home services grid) — icon + name + one line. */
export function ServicePreviewCard({ service }: { service: Service }) {
  return (
    <div className="group relative flex flex-col gap-4 rounded-2xl border border-charcoal/10 bg-cream p-8 transition-all duration-500 ease-luxe hover:-translate-y-1 hover:border-gold hover:shadow-[0_20px_50px_-20px_rgba(201,169,97,0.5)]">
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-blush/50 text-gold-dark transition-colors duration-500 group-hover:bg-gold group-hover:text-charcoal">
        <Icon name={service.icon} className="h-7 w-7" />
      </span>
      <h3 className="font-serif text-xl text-charcoal">{service.name}</h3>
      <p className="font-sans text-sm leading-relaxed text-charcoal-muted">
        {service.short}
      </p>
      <span className="mt-2 inline-flex items-center gap-2 font-sans text-[12px] uppercase tracking-luxe text-gold-dark opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        Learn more <Icon name="arrowRight" className="h-4 w-4" />
      </span>
    </div>
  );
}

/** Full detail card (Services page) — image + description + WhatsApp CTA. */
export function ServiceDetailCard({ service }: { service: Service }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition-all duration-500 ease-luxe hover:border-gold hover:shadow-[0_24px_60px_-24px_rgba(26,26,26,0.35)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={service.image}
          alt={service.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
          loading="lazy"
        />
        {service.priceFrom && (
          <span className="absolute right-4 top-4 rounded-full bg-cream/95 px-4 py-1.5 font-sans text-[12px] font-medium tracking-wide text-charcoal">
            From {service.priceFrom}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-7">
        <div className="mb-3 flex items-center gap-3">
          <Icon name={service.icon} className="h-6 w-6 text-gold-dark" />
          <h3 className="font-serif text-xl text-charcoal">{service.name}</h3>
        </div>
        <p className="flex-1 font-sans text-sm leading-relaxed text-charcoal-muted">
          {service.description}
        </p>
        <a
          href={whatsappLink(
            `Hi Falodi Makeover, I'd like to enquire about ${service.name}.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/20 px-6 py-3 font-sans text-[12px] uppercase tracking-luxe text-charcoal transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
        >
          <Icon name="whatsapp" className="h-4 w-4" /> Enquire on WhatsApp
        </a>
      </div>
    </article>
  );
}
