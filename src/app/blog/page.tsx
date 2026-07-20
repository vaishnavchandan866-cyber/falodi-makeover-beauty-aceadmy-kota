import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/features/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/anim/Reveal";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/icons";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Beauty Blog — Bridal, Makeup & Skincare Tips from Kota",
  description:
    "Expert beauty tips, bridal guides and career advice from Falodi Makeover & Beauty Academy, Kota. Read the latest from our artists and educators.",
  alternates: { canonical: "/blog" },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
        ]}
      />
      <PageHero
        eyebrow="Journal"
        title="The Falodi Beauty Blog"
        intro="Bridal guides, skincare timelines and beauty-career advice — written by our team for the brides and students of Kota."
        image="https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=2000&q=80"
        crumbs={[{ name: "Blog", href: "/blog" }]}
      />

      <Section className="bg-cream">
        {/* Featured post */}
        <Reveal>
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid overflow-hidden rounded-2xl border border-charcoal/10 bg-white md:grid-cols-2"
          >
            <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.cover}
                alt={featured.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 font-sans text-[11px] uppercase tracking-luxe text-charcoal">
                Featured
              </span>
            </div>
            <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
              <div className="flex flex-wrap gap-2">
                {featured.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-blush px-3 py-1 font-sans text-[11px] uppercase tracking-luxe text-gold-dark"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <h2 className="font-serif text-3xl leading-tight text-charcoal">
                {featured.title}
              </h2>
              <p className="font-sans leading-relaxed text-charcoal-muted">
                {featured.excerpt}
              </p>
              <div className="mt-2 flex items-center gap-4 font-sans text-[13px] text-charcoal-muted">
                <span>{formatDate(featured.date)}</span>
                <span className="text-gold">•</span>
                <span>{featured.readingTime}</span>
              </div>
              <span className="mt-2 inline-flex items-center gap-2 font-sans text-[12px] uppercase tracking-luxe text-gold-dark">
                Read Article <Icon name="arrowRight" className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Grid */}
        <Reveal stagger className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-[0_24px_60px_-28px_rgba(26,26,26,0.4)]"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.cover}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-7">
                <div className="flex flex-wrap gap-2">
                  {post.tags.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-blush px-3 py-1 font-sans text-[10px] uppercase tracking-luxe text-gold-dark"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="font-serif text-xl leading-snug text-charcoal">
                  {post.title}
                </h3>
                <p className="flex-1 font-sans text-sm leading-relaxed text-charcoal-muted">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-3 font-sans text-[12px] text-charcoal-muted">
                  <span>{formatDate(post.date)}</span>
                  <span className="text-gold">•</span>
                  <span>{post.readingTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </Reveal>
      </Section>
    </>
  );
}
