import Link from "next/link";
import { Hero } from "@/components/features/Hero";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/anim/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { ServicePreviewCard } from "@/components/features/ServiceCard";
import { CoursePreviewCard } from "@/components/features/CourseCard";
import { BeforeAfterSlider } from "@/components/features/BeforeAfterSlider";
import { TestimonialCarousel } from "@/components/features/TestimonialCarousel";
import { InstagramFeed } from "@/components/features/InstagramFeed";
import { GoogleReviews } from "@/components/features/GoogleReviews";
import { Icon } from "@/components/icons";
import { services } from "@/data/services";
import { featuredCourses } from "@/data/courses";
import { testimonials } from "@/data/testimonials";
import { beforeAfterSets } from "@/data/beforeAfter";
import { site, whatsappLink } from "@/lib/site";

const stats = [
  { value: "10+", label: "Years of Artistry" },
  { value: "2,000+", label: "Happy Clients" },
  { value: "500+", label: "Students Trained" },
  { value: "100%", label: "Certified Courses" },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Intro / stats */}
      <Section className="bg-cream">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal stagger className="flex flex-col gap-6">
            <Eyebrow>Welcome to Falodi Makeover</Eyebrow>
            <h2 className="font-serif text-3xl leading-tight text-charcoal md:text-[42px] md:leading-[1.15]">
              Kota&apos;s home of luxury beauty &amp; professional education
            </h2>
            <p className="font-sans leading-relaxed text-charcoal-muted">
              At Falodi Makeover &amp; Beauty Academy we bring together two
              passions under one roof — an elegant makeover studio for brides
              and clients who want to look their absolute best, and a
              professional academy shaping the next generation of makeup
              artists. Every look is crafted with premium products, a refined
              eye and genuine care.
            </p>
            <div className="flex flex-wrap gap-4">
              <LinkButton href="/services" variant="primary">
                Our Services
              </LinkButton>
              <LinkButton href="/about" variant="outline">
                Our Story
              </LinkButton>
            </div>
          </Reveal>

          <Reveal className="grid grid-cols-2 gap-5">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center justify-center rounded-2xl border border-charcoal/10 bg-white px-6 py-10 text-center"
              >
                <span className="font-serif text-4xl text-gold-dark md:text-5xl">
                  {s.value}
                </span>
                <span className="mt-2 font-sans text-[12px] uppercase tracking-luxe text-charcoal-muted">
                  {s.label}
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* Services preview */}
      <Section className="bg-blush/30">
        <div className="flex flex-col items-center">
          <SectionHeading
            eyebrow="Parlour Services"
            title="Everything you need to look radiant"
            intro="From timeless bridal artistry to everyday glow — explore our signature makeover services."
          />
        </div>
        <Reveal
          stagger
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.slice(0, 6).map((service) => (
            <ServicePreviewCard key={service.slug} service={service} />
          ))}
        </Reveal>
        <div className="mt-12 flex justify-center">
          <LinkButton href="/services" variant="primary" size="lg">
            View All Services <Icon name="arrowRight" className="h-4 w-4" />
          </LinkButton>
        </div>
      </Section>

      {/* Academy preview */}
      <Section className="bg-charcoal">
        <div className="flex flex-col items-center">
          <SectionHeading
            eyebrow="Beauty Academy"
            title="Learn from the best in Kota"
            intro="Professional, certified courses designed to turn your passion for beauty into a thriving career."
            variant="light"
          />
        </div>
        <Reveal stagger className="mt-14 grid gap-7 md:grid-cols-3">
          {featuredCourses.map((course) => (
            <CoursePreviewCard key={course.slug} course={course} />
          ))}
        </Reveal>
        <div className="mt-12 flex justify-center">
          <LinkButton href="/academy" variant="gold" size="lg">
            View All Courses <Icon name="arrowRight" className="h-4 w-4" />
          </LinkButton>
        </div>
      </Section>

      {/* Before / After */}
      <Section className="bg-cream">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <BeforeAfterSlider
              before={beforeAfterSets[0].before}
              after={beforeAfterSets[0].after}
            />
          </Reveal>
          <Reveal
            stagger
            className="order-1 flex flex-col gap-6 lg:order-2"
          >
            <Eyebrow>The Transformation</Eyebrow>
            <h2 className="font-serif text-3xl leading-tight text-charcoal md:text-[42px] md:leading-[1.15]">
              See the artistry for yourself
            </h2>
            <p className="font-sans leading-relaxed text-charcoal-muted">
              Drag the slider to reveal a real Falodi Makeover transformation.
              Our approach enhances your natural features for a flawless,
              long-lasting finish that photographs beautifully — on your wedding
              day and every celebration in between.
            </p>
            <div className="flex flex-wrap gap-4">
              <LinkButton
                href={whatsappLink(
                  "Hi Falodi Makeover, I'd like to book a bridal trial.",
                )}
                variant="gold"
              >
                <Icon name="whatsapp" className="h-4 w-4" /> Book a Trial
              </LinkButton>
              <LinkButton href="/gallery" variant="outline">
                View Gallery
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-blush/30">
        <div className="flex flex-col items-center">
          <SectionHeading
            eyebrow="Testimonials"
            title="Loved by clients & students alike"
          />
        </div>
        <div className="mt-14">
          <TestimonialCarousel items={testimonials} />
        </div>
      </Section>

      {/* Google reviews */}
      <Section className="bg-cream">
        <GoogleReviews />
      </Section>

      {/* Instagram feed */}
      <Section className="bg-cream pt-0">
        <div className="flex flex-col items-center">
          <SectionHeading
            eyebrow={site.instagramHandle}
            title="Follow our latest work"
            intro="A glimpse of our makeovers, student creations and academy life."
          />
        </div>
        <Reveal className="mt-14">
          <InstagramFeed />
        </Reveal>
        <div className="mt-10 flex justify-center">
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 px-6 py-3 font-sans text-[12px] uppercase tracking-luxe text-charcoal transition-colors hover:border-gold hover:text-gold-dark"
          >
            <Icon name="instagram" className="h-4 w-4" /> Follow on Instagram
          </a>
        </div>
      </Section>

      {/* CTA band */}
      <section className="relative overflow-hidden bg-charcoal py-20 md:py-28">
        <div className="mx-auto max-w-container px-6 text-center md:px-10">
          <Reveal stagger className="mx-auto flex max-w-2xl flex-col items-center gap-6">
            <Eyebrow>Ready when you are</Eyebrow>
            <h2 className="font-serif text-3xl leading-tight text-cream md:text-5xl">
              Book your makeover or enrol today
            </h2>
            <p className="font-sans text-cream/70">
              Visit us at {site.address.line1}, {site.address.line2}, Kota — or
              reach out on WhatsApp for instant answers.
            </p>
            <div className="mt-2 flex flex-col gap-4 sm:flex-row">
              <LinkButton
                href={whatsappLink(
                  "Hi Falodi Makeover, I'd like to book an appointment.",
                )}
                variant="gold"
                size="lg"
              >
                <Icon name="whatsapp" className="h-4 w-4" /> Book on WhatsApp
              </LinkButton>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/40 px-8 py-4 font-sans text-sm uppercase tracking-luxe text-cream transition-colors hover:border-gold hover:text-gold"
              >
                Contact Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
