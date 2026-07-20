import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/icons";
import { blogPosts } from "@/data/blog";
import { site, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: [post.cover],
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.cover,
    datePublished: post.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />

      {/* Header */}
      <section className="relative flex min-h-[52vh] items-end overflow-hidden pt-24">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center"
          style={{ backgroundImage: `url('${post.cover}')` }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/60 via-charcoal/60 to-charcoal/90" />
        <div className="mx-auto w-full max-w-3xl px-6 pb-14">
          <nav className="mb-5 flex items-center gap-2 font-sans text-[12px] uppercase tracking-luxe text-cream/60">
            <Link href="/" className="hover:text-gold">Home</Link>
            <Icon name="arrowRight" className="h-3.5 w-3.5" />
            <Link href="/blog" className="hover:text-gold">Blog</Link>
          </nav>
          <div className="mb-4 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-gold/90 px-3 py-1 font-sans text-[10px] uppercase tracking-luxe text-charcoal"
              >
                {t}
              </span>
            ))}
          </div>
          <h1 className="font-serif text-3xl leading-tight text-cream md:text-[46px] md:leading-[1.12]">
            {post.title}
          </h1>
          <div className="mt-5 flex items-center gap-4 font-sans text-[13px] text-cream/70">
            <span>{post.author}</span>
            <span className="text-gold">•</span>
            <span>{formatDate(post.date)}</span>
            <span className="text-gold">•</span>
            <span>{post.readingTime}</span>
          </div>
        </div>
      </section>

      {/* Body */}
      <Section className="bg-cream">
        <article className="mx-auto max-w-3xl">
          <div className="flex flex-col gap-6 font-sans text-[17px] leading-[1.8] text-charcoal-muted">
            {post.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-gold/40 bg-blush/40 p-8 text-center">
            <h3 className="font-serif text-2xl text-charcoal">
              Ready to book or enrol?
            </h3>
            <p className="mx-auto mt-3 max-w-md font-sans text-sm text-charcoal-muted">
              Message our team on WhatsApp for makeovers, bridal bookings and
              course details in Kota.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <LinkButton
                href={whatsappLink("Hi Falodi Makeover, I read your blog and have a question.")}
                variant="gold"
              >
                <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp Us
              </LinkButton>
              <LinkButton href="/contact" variant="outline">
                Contact
              </LinkButton>
            </div>
          </div>
        </article>
      </Section>

      {/* Related */}
      <Section className="bg-blush/30 pt-0">
        <h2 className="mb-10 text-center font-serif text-3xl text-charcoal">
          Keep reading
        </h2>
        <div className="mx-auto grid max-w-4xl gap-7 md:grid-cols-2">
          {related.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-28px_rgba(26,26,26,0.4)]"
            >
              <div className="aspect-[3/2] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.cover}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg text-charcoal">{p.title}</h3>
                <p className="mt-2 font-sans text-sm text-charcoal-muted">
                  {p.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
