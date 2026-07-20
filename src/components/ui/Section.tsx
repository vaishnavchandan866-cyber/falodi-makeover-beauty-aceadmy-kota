import type { ReactNode } from "react";
import { Reveal } from "@/components/anim/Reveal";

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-container px-6 md:px-10">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-wide2 text-gold-dark">
      <span className="h-px w-8 bg-gold" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  variant = "dark",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  variant?: "dark" | "light";
}) {
  const alignCls = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  const titleColor = variant === "light" ? "text-cream" : "text-charcoal";
  const introColor = variant === "light" ? "text-cream/70" : "text-charcoal-muted";

  return (
    <Reveal
      stagger
      className={`flex max-w-2xl flex-col gap-5 ${alignCls}`}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2
        className={`font-serif text-3xl leading-tight md:text-[42px] md:leading-[1.15] ${titleColor}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`font-sans text-base leading-relaxed ${introColor}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
