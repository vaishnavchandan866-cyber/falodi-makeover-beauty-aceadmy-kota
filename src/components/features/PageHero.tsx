import Link from "next/link";
import { Reveal } from "@/components/anim/Reveal";
import { Icon } from "@/components/icons";

type Crumb = { name: string; href: string };

/** Compact hero banner for inner pages with a breadcrumb. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  crumbs = [],
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  image: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative flex min-h-[52vh] items-center overflow-hidden pt-24">
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/75 via-charcoal/60 to-charcoal/85" />

      <div className="mx-auto w-full max-w-container px-6 md:px-10">
        <Reveal stagger className="flex max-w-2xl flex-col gap-5">
          {eyebrow && (
            <span className="inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-wide2 text-gold">
              <span className="h-px w-8 bg-gold" />
              {eyebrow}
            </span>
          )}
          <h1 className="font-serif text-4xl leading-tight text-cream md:text-[54px] md:leading-[1.1]">
            {title}
          </h1>
          {intro && (
            <p className="max-w-xl font-sans text-base leading-relaxed text-cream/80 md:text-lg">
              {intro}
            </p>
          )}
          <nav className="mt-2 flex items-center gap-2 font-sans text-[12px] uppercase tracking-luxe text-cream/60">
            <Link href="/" className="hover:text-gold">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.href} className="flex items-center gap-2">
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
                <Link href={c.href} className="hover:text-gold">
                  {c.name}
                </Link>
              </span>
            ))}
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
