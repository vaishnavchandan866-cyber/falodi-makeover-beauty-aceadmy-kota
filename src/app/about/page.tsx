import type { Metadata } from "next";
import { PageHero } from "@/components/features/PageHero";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/anim/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/icons";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — Falodi Makeover & Beauty Academy, Kota",
  description:
    "Meet the team behind Kota's premier beauty parlour and academy. A decade of bridal artistry, hundreds of trained students and a passion for beauty done right.",
  alternates: { canonical: "/about" },
};

const whyUs = [
  { icon: "crown", title: "A Decade of Artistry", text: "Over 10 years perfecting bridal and HD makeup for the brides of Kota." },
  { icon: "award", title: "Certified Excellence", text: "Professionally trained artists and a fully accredited teaching academy." },
  { icon: "gem", title: "Premium Everything", text: "Only high-quality, skin-friendly products and hygienic, sanitised tools." },
  { icon: "star", title: "Personal Attention", text: "Every client and student matters — small batches, tailored looks, real care." },
];

const milestones = [
  { year: "10+", label: "Years of experience" },
  { year: "2,000+", label: "Makeovers delivered" },
  { year: "500+", label: "Students certified" },
  { year: "5.0", label: "Average client rating" },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "About", url: "/about" },
        ]}
      />
      <PageHero
        eyebrow="Our Story"
        title="Passion, Artistry & Education"
        intro="Falodi Makeover & Beauty Academy was born from a simple belief — that everyone deserves to feel beautiful, and that beauty is a craft worth teaching."
        image="https://images.unsplash.com/photo-1503104834685-7205e8607eb9?auto=format&fit=crop&w=2000&q=80"
        crumbs={[{ name: "About", href: "/about" }]}
      />

      {/* Founder story */}
      <Section className="bg-cream">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=80"
              alt="Founder of Falodi Makeover & Beauty Academy"
              className="h-full w-full object-cover"
            />
          </Reveal>
          <Reveal stagger className="flex flex-col gap-6">
            <Eyebrow>The Founder</Eyebrow>
            <h2 className="font-serif text-3xl leading-tight text-charcoal md:text-[42px] md:leading-[1.15]">
              A journey from passion to profession
            </h2>
            <div className="flex flex-col gap-4 font-sans leading-relaxed text-charcoal-muted">
              <p>
                What began as a love for makeup and a single chair has grown into
                one of Kota&apos;s most trusted names in beauty. Over the years,
                we&apos;ve had the honour of making thousands of brides feel
                radiant on the most important day of their lives.
              </p>
              <p>
                That same passion led to the founding of our academy — a place to
                share hard-won skills and help others build careers in beauty.
                Today, our graduates work across Rajasthan as freelance artists,
                salon professionals and proud studio owners.
              </p>
              <p>
                Whether you visit us for a makeover or to learn the craft, our
                promise is the same: honesty, artistry and genuine care in
                everything we do.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <LinkButton href="/academy" variant="primary">
                Explore Courses
              </LinkButton>
              <LinkButton
                href={whatsappLink("Hi Falodi Makeover, I'd like to know more about you.")}
                variant="outline"
              >
                <Icon name="whatsapp" className="h-4 w-4" /> Say Hello
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Milestones */}
      <Section className="bg-charcoal">
        <Reveal stagger className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m) => (
            <div key={m.label} className="flex flex-col gap-2">
              <span className="font-serif text-5xl text-gold md:text-6xl">
                {m.year}
              </span>
              <span className="font-sans text-[12px] uppercase tracking-luxe text-cream/70">
                {m.label}
              </span>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* Why choose us */}
      <Section className="bg-blush/30">
        <div className="flex flex-col items-center">
          <SectionHeading eyebrow="Why Choose Us" title="The Falodi difference" />
        </div>
        <Reveal stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w) => (
            <div
              key={w.title}
              className="flex flex-col gap-4 rounded-2xl bg-white p-8 text-center"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-blush/50 text-gold-dark">
                <Icon name={w.icon} className="h-7 w-7" />
              </span>
              <h3 className="font-serif text-lg text-charcoal">{w.title}</h3>
              <p className="font-sans text-sm leading-relaxed text-charcoal-muted">
                {w.text}
              </p>
            </div>
          ))}
        </Reveal>
      </Section>
    </>
  );
}
