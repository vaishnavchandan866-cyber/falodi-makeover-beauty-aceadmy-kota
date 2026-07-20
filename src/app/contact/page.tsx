import type { Metadata } from "next";
import { PageHero } from "@/components/features/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/anim/Reveal";
import { ContactForm } from "@/components/features/ContactForm";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/icons";
import { site, telLink, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us — Book a Makeover or Course in Kota",
  description:
    "Get in touch with Falodi Makeover & Beauty Academy in Kota. Book a makeover, enquire about courses, call, WhatsApp or visit us at Hotel Square 36, Near Rama Krishna Puram.",
  alternates: { canonical: "/contact" },
};

const contactCards = [
  {
    icon: "phone",
    label: "Call / WhatsApp",
    value: site.phoneDisplay,
    href: telLink,
  },
  {
    icon: "mapPin",
    label: "Visit Us",
    value: site.address.full,
    href: site.mapsLink,
  },
  {
    icon: "clock",
    label: "Business Hours",
    value: "Mon–Sat: 10AM–8PM · Sun: 11AM–6PM",
    href: null,
  },
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact" },
        ]}
      />
      <PageHero
        eyebrow="Get in Touch"
        title="Let's Talk Beauty"
        intro="Whether you're planning your bridal look or starting a beauty career, we'd love to hear from you."
        image="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=2000&q=80"
        crumbs={[{ name: "Contact", href: "/contact" }]}
      />

      <Section className="bg-cream">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          {/* Info */}
          <Reveal stagger className="flex flex-col gap-6">
            <span className="inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-wide2 text-gold-dark">
              <span className="h-px w-8 bg-gold" /> Reach Us
            </span>
            <h2 className="font-serif text-3xl leading-tight text-charcoal md:text-4xl">
              We&apos;re here to help
            </h2>
            <p className="font-sans leading-relaxed text-charcoal-muted">
              Reach out by phone, WhatsApp or the form — whichever is easiest.
              For the fastest response, message us on WhatsApp.
            </p>

            <div className="mt-2 flex flex-col gap-4">
              {contactCards.map((c) => {
                const inner = (
                  <div className="flex items-start gap-4 rounded-2xl border border-charcoal/10 bg-white p-6 transition-colors hover:border-gold">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blush/60 text-gold-dark">
                      <Icon name={c.icon} className="h-6 w-6" />
                    </span>
                    <div>
                      <div className="font-sans text-[11px] uppercase tracking-luxe text-charcoal-muted/70">
                        {c.label}
                      </div>
                      <div className="mt-1 font-sans text-[15px] text-charcoal">
                        {c.value}
                      </div>
                    </div>
                  </div>
                );
                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={c.label}>{inner}</div>
                );
              })}
            </div>

            <a
              href={whatsappLink("Hi Falodi Makeover, I'd like to get in touch.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 font-sans text-[13px] uppercase tracking-luxe text-white transition-opacity hover:opacity-90"
            >
              <Icon name="whatsapp" className="h-5 w-5" /> Chat on WhatsApp
            </a>
          </Reveal>

          {/* Form */}
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </Section>

      {/* Map */}
      <section className="w-full">
        <iframe
          title={`Map to ${site.name}`}
          src={site.mapsEmbed}
          className="h-[420px] w-full grayscale-[0.15]"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </>
  );
}
