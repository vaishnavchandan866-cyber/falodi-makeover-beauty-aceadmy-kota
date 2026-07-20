import type { Metadata } from "next";
import { PageHero } from "@/components/features/PageHero";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/anim/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/icons";
import { testimonials } from "@/data/testimonials";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Testimonials — What Our Clients & Students Say",
  description:
    "Real reviews from brides, clients and beauty students of Falodi Makeover & Beauty Academy, Kota. See why we're rated 5 stars.",
  alternates: { canonical: "/testimonials" },
};

/** Optional video testimonials — paste YouTube embed IDs to enable. */
const videoTestimonials: { id: string; title: string }[] = [];

export default function TestimonialsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Testimonials", url: "/testimonials" },
        ]}
      />
      <PageHero
        eyebrow="Reviews"
        title="Loved by Kota"
        intro="Hundreds of brides, party clients and proud graduates — here's what they have to say about their Falodi experience."
        image="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=2000&q=80"
        crumbs={[{ name: "Testimonials", href: "/testimonials" }]}
      />

      <Section className="bg-cream">
        <div className="flex flex-col items-center">
          <SectionHeading
            eyebrow="Testimonial Wall"
            title="In their own words"
          />
        </div>
        <Reveal stagger className="mt-14 columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
          {testimonials.concat(testimonials.slice(0, 3)).map((t, i) => (
            <figure
              key={i}
              className="break-inside-avoid rounded-2xl border border-charcoal/10 bg-white p-7"
            >
              <div className="mb-4 flex gap-1 text-gold">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Icon key={s} name="star" className="h-4 w-4 fill-gold" />
                ))}
              </div>
              <blockquote className="font-sans text-[15px] leading-relaxed text-charcoal-muted">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blush font-serif text-lg text-gold-dark">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-sans text-sm font-semibold text-charcoal">
                    {t.name}
                  </span>
                  <span className="block font-sans text-[12px] text-charcoal-muted">
                    {t.role} · <span className="capitalize text-gold-dark">{t.type}</span>
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </Section>

      {videoTestimonials.length > 0 && (
        <Section className="bg-blush/30">
          <div className="flex flex-col items-center">
            <SectionHeading eyebrow="Watch" title="Video testimonials" />
          </div>
          <Reveal stagger className="mt-14 grid gap-6 md:grid-cols-2">
            {videoTestimonials.map((v) => (
              <div key={v.id} className="aspect-video overflow-hidden rounded-2xl">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${v.id}`}
                  title={v.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ))}
          </Reveal>
        </Section>
      )}

      <Section className="bg-charcoal">
        <Reveal stagger className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <Eyebrow>Your turn</Eyebrow>
          <h2 className="font-serif text-3xl leading-tight text-cream md:text-5xl">
            Become our next happy story
          </h2>
          <LinkButton
            href={whatsappLink("Hi Falodi Makeover, I'd like to book an appointment.")}
            variant="gold"
            size="lg"
          >
            <Icon name="whatsapp" className="h-4 w-4" /> Book Your Experience
          </LinkButton>
        </Reveal>
      </Section>
    </>
  );
}
