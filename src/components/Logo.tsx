import Link from "next/link";

type LogoProps = {
  /** "dark" text for light backgrounds, "light" text for dark/hero backgrounds */
  variant?: "dark" | "light";
  /** hide the wordmark text and show the monogram only */
  monogramOnly?: boolean;
  className?: string;
  href?: string | null;
};

/**
 * Pure-SVG brand mark for Falodi Makeover & Beauty Academy.
 * Interlocking "FM" monogram inside a thin champagne-gold oval frame, paired
 * with the full name set in Playfair Display. Scales cleanly; on small screens
 * the wordmark text is hidden via `sm:` so only the monogram shows.
 */
export function Logo({
  variant = "dark",
  monogramOnly = false,
  className = "",
  href = "/",
}: LogoProps) {
  const textColor = variant === "light" ? "#FAF7F2" : "#1a1a1a";
  const subColor = variant === "light" ? "#DcC489" : "#A88843";

  const mark = (
    <span className={`flex items-center gap-3 ${className}`}>
      {/* Monogram */}
      <svg
        width="46"
        height="46"
        viewBox="0 0 64 64"
        role="img"
        aria-label="Falodi Makeover & Beauty Academy monogram"
        className="shrink-0"
      >
        {/* oval frame */}
        <ellipse
          cx="32"
          cy="32"
          rx="29"
          ry="24"
          fill="none"
          stroke="#C9A961"
          strokeWidth="1.1"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="25.5"
          ry="20.5"
          fill="none"
          stroke="#C9A961"
          strokeWidth="0.5"
          opacity="0.55"
        />
        {/* interlocking F + M */}
        <g
          fill="none"
          stroke={textColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* F */}
          <path d="M22 21 h9 M22 21 v22 M22 32 h7" />
          {/* M interlocking to the right */}
          <path d="M33 43 V25 l5 8 5 -8 V43" />
        </g>
        {/* tiny accent dots */}
        <circle cx="32" cy="9.5" r="1.1" fill="#C9A961" />
        <circle cx="32" cy="54.5" r="1.1" fill="#C9A961" />
      </svg>

      {/* Wordmark */}
      {!monogramOnly && (
        <span className="hidden sm:flex flex-col leading-none">
          <span
            className="font-serif text-[17px] md:text-[19px] tracking-wide"
            style={{ color: textColor }}
          >
            Falodi Makeover
          </span>
          <span
            className="mt-1 font-sans text-[9px] md:text-[10px] uppercase tracking-[0.28em]"
            style={{ color: subColor }}
          >
            &amp; Beauty Academy
          </span>
        </span>
      )}
    </span>
  );

  if (href === null) return mark;

  return (
    <Link href={href} aria-label="Falodi Makeover & Beauty Academy — home">
      {mark}
    </Link>
  );
}
