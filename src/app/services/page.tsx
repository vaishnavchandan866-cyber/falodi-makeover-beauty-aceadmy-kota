import type { Metadata } from "next";
import { PageHero } from "@/components/features/PageHero";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/anim/Reveal";
import { ServiceDetailCard } from "@/components/features/ServiceCard";
import { LinkButton } from "@/components/ui/Button";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/icons";
import { services } from "@/data/services";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Beauty Parlour Services in Kota — Bridal, HD Makeup, Hair & More",
  description:
    "Explore premium beauty parlour services in Kota: bridal & party makeup, HD/airbrush, hair styling, skin & facial, nail art, mehndi and pre-bridal packages. Enquire on WhatsApp.",
  alternates: { canonical: "/services" },
};

const promises = [
  { icon: "gem", title: "Premium Products", text: "HD & long-wear ranges chosen for Rajasthan's climate." },
  { icon: "crown", title: "Expert Artists", text: "Skilled, certified professionals with years of bridal experience." },
  { icon: "leaf", title: "Hygienic Studio", text: "Sanitised tools and a calm, luxurious environment." },
  { icon: "star", title: "Tailored to You", text: "Every look personalised to your skin, outfit and occasion." },
];

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
        ]}
      />
      <PageHero
        eyebrow="Parlour Services"
        title="Beauty Services in Kota"
        intro="From your wedding day to every celebration in between — indulge in makeovers crafted with artistry, premium products and genuine care."
        image="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=2000&q=80"
        crumbs={[{ name: "Services", href: "/services" }]}
      />

      <Section className="bg-cream">
        <div className="flex flex-col items-center">
          <SectionHeading
            eyebrow="Our Menu"
            title="Signature makeover services"
            intro="Tap any service to enquire instantly on WhatsApp. Custom packages available for weddings and events."
          />
        </div>
        <Reveal
          stagger
          className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <ServiceDetailCard key={service.slug} service={service} />
          ))}
        </Reveal>
      </Section>

      {/* Why us */}
      <Section className="bg-blush/30">
        <div className="flex flex-col items-center">
          <SectionHeading eyebrow="The Falodi Promise" title="Why clients choose us" />
        </div>
        <Reveal stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p) => (
            <div
              key={p.title}
              className="flex flex-col gap-4 rounded-2xl bg-white p-8 text-center"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-blush/50 text-gold-dark">
                <Icon name={p.icon} className="h-7 w-7" />
              </span>
              <h3 className="font-serif text-lg text-charcoal">{p.title}</h3>
              <p className="font-sans text-sm leading-relaxed text-charcoal-muted">
                {p.text}
              </p>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* CTA */}
      <Section className="bg-charcoal">
        <Reveal stagger className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <Eyebrow>Book your appointment</Eyebrow>
          <h2 className="font-serif text-3xl leading-tight text-cream md:text-5xl">
            Let&apos;s create your perfect look
          </h2>
          <p className="font-sans text-cream/70">
            Message us on WhatsApp to check availability, discuss packages or
            book a bridal trial.
          </p>
          <LinkButton
            href={whatsappLink(
              "Hi Falodi Makeover, I'd like to enquire about your services.",
            )}
            variant="gold"
            size="lg"
          >
            <Icon name="whatsapp" className="h-4 w-4" /> Enquire on WhatsApp
          </LinkButton>
        </Reveal>
      </Section>
    </>
  );
}
