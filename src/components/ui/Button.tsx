import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost" | "gold";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-charcoal text-cream hover:bg-charcoal-soft border border-charcoal",
  gold: "bg-gold text-charcoal hover:bg-gold-dark border border-gold hover:border-gold-dark",
  outline:
    "bg-transparent text-charcoal border border-charcoal/30 hover:border-gold hover:text-gold",
  ghost: "bg-transparent text-cream border border-cream/40 hover:border-gold hover:text-gold",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-[13px]",
  lg: "px-8 py-4 text-sm",
};

const baseClass =
  "inline-flex items-center justify-center gap-2 font-sans uppercase tracking-[0.18em] font-medium transition-all duration-300 ease-luxe rounded-full";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`${baseClass} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

type LinkButtonProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function LinkButton({
  variant = "primary",
  size = "md",
  className = "",
  href,
  children,
  ...rest
}: LinkButtonProps) {
  const cls = `${baseClass} ${variants[variant]} ${sizes[size]} ${className}`;
  const isExternal = /^https?:|^tel:|^mailto:/.test(href);

  if (isExternal) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
