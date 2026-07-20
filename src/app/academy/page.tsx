import type { Metadata } from "next";
import { PageHero } from "@/components/features/PageHero";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/anim/Reveal";
import { CourseFullCard } from "@/components/features/CourseCard";
import { LinkButton } from "@/components/ui/Button";
import { CoursesJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/icons";
import { courses } from "@/data/courses";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Beauty Academy in Kota — Certified Makeup & Beauty Courses",
  description:
    "Join Kota's leading beauty academy. Certified makeup courses — Basic, Advanced & Bridal, Hair Styling, Nail Art and a 6-month Diploma with placement assistance. Enrol now.",
  alternates: { canonical: "/academy" },
};

const benefits = [
  { icon: "award", title: "Recognised Certification", text: "Industry-recognised certificates to launch your career with confidence." },
  { icon: "crown", title: "Small Batches", text: "Personal attention with limited seats and hands-on model practice." },
  { icon: "sparkle", title: "Portfolio Shoots", text: "Build a professional portfolio during your course." },
  { icon: "check", title: "Placement Support", text: "Guidance and placement assistance for diploma students." },
];

const steps = [
  { n: "01", title: "Enquire", text: "Message us on WhatsApp or fill the enquiry form to discuss the right course for you." },
  { n: "02", title: "Enrol", text: "Reserve your seat for the next batch and complete a simple registration." },
  { n: "03", title: "Learn", text: "Train hands-on with expert artists using professional products." },
  { n: "04", title: "Get Certified", text: "Graduate with a certificate, portfolio and career guidance." },
];

export default function AcademyPage() {
  return (
    <>
      <CoursesJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Academy", url: "/academy" },
        ]}
      />
      <PageHero
        eyebrow="Beauty Academy"
        title="Build Your Career in Beauty"
        intro="Certified, hands-on courses in makeup, hair, skin and nails — taught by working professionals in the heart of Kota."
        image="https://images.unsplash.com/photo-1522337094846-8a818192de1f?auto=format&fit=crop&w=2000&q=80"
        crumbs={[{ name: "Academy", href: "/academy" }]}
      />

      {/* Benefits */}
      <Section className="bg-cream">
        <div className="flex flex-col items-center">
          <SectionHeading
            eyebrow="Why our academy"
            title="Learn beauty the professional way"
            intro="More than technique — we teach the business, hygiene and confidence to succeed in the beauty industry."
          />
        </div>
        <Reveal stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="flex flex-col gap-4 rounded-2xl border border-charcoal/10 bg-white p-8 text-center"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-blush/50 text-gold-dark">
                <Icon name={b.icon} className="h-7 w-7" />
              </span>
              <h3 className="font-serif text-lg text-charcoal">{b.title}</h3>
              <p className="font-sans text-sm leading-relaxed text-charcoal-muted">
                {b.text}
              </p>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* Courses */}
      <Section className="bg-blush/30">
        <div className="flex flex-col items-center">
          <SectionHeading
            eyebrow="Our Courses"
            title="Certified beauty & makeup courses"
            intro="Expand any course to view the full syllabus and next batch dates. Enrol directly on WhatsApp."
          />
        </div>
        <Reveal stagger className="mt-14 flex flex-col gap-8">
          {courses.map((course) => (
            <CourseFullCard key={course.slug} course={course} />
          ))}
        </Reveal>
      </Section>

      {/* How it works */}
      <Section className="bg-charcoal">
        <div className="flex flex-col items-center">
          <SectionHeading
            eyebrow="How it works"
            title="From enquiry to certification"
            variant="light"
          />
        </div>
        <Reveal stagger className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="flex flex-col gap-4">
              <span className="font-serif text-5xl text-gold">{s.n}</span>
              <h3 className="font-serif text-xl text-cream">{s.title}</h3>
              <p className="font-sans text-sm leading-relaxed text-cream/70">
                {s.text}
              </p>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* CTA */}
      <Section className="bg-cream">
        <Reveal stagger className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <Eyebrow>Seats are limited</Eyebrow>
          <h2 className="font-serif text-3xl leading-tight text-charcoal md:text-5xl">
            Start your beauty career this batch
          </h2>
          <p className="font-sans text-charcoal-muted">
            Reserve your seat for the upcoming batch. Ask us about fees, EMI
            options and course schedules.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <LinkButton
              href={whatsappLink(
                "Hi Falodi Makeover, I'd like to enrol in a beauty course. Please share the details.",
              )}
              variant="gold"
              size="lg"
            >
              <Icon name="whatsapp" className="h-4 w-4" /> Enrol on WhatsApp
            </LinkButton>
            <LinkButton href="/contact" variant="outline" size="lg">
              Request a Callback
            </LinkButton>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
