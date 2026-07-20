import { site } from "@/lib/site";
import { Icon } from "@/components/icons";

/**
 * Google reviews widget placeholder. Drop in a live widget later (e.g.
 * Elfsight / EmbedSocial / Google Places API) where marked.
 */
export function GoogleReviews() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-6 rounded-2xl border border-charcoal/10 bg-white p-10 text-center">
      <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden>
        <path
          fill="#4285F4"
          d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.9a5 5 0 01-2.2 3.3v2.7h3.6c2.1-2 3.2-4.9 3.2-7.8z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.9 0 5.4-1 7.2-2.6l-3.6-2.7c-1 .7-2.3 1.1-3.6 1.1-2.8 0-5.1-1.9-6-4.4H2.3v2.8A11 11 0 0012 23z"
        />
        <path
          fill="#FBBC05"
          d="M6 14.4a6.6 6.6 0 010-4.2V7.4H2.3a11 11 0 000 9.8L6 14.4z"
        />
        <path
          fill="#EA4335"
          d="M12 5.6c1.6 0 3 .6 4.1 1.6l3.1-3.1A11 11 0 0012 1 11 11 0 002.3 7.4L6 10.2c.9-2.5 3.2-4.6 6-4.6z"
        />
      </svg>
      <div className="flex items-center gap-1 text-gold">
        {Array.from({ length: 5 }).map((_, i) => (
          <Icon key={i} name="star" className="h-6 w-6 fill-gold" />
        ))}
      </div>
      <p className="font-serif text-2xl text-charcoal">
        Rated 5.0 by our Kota clients
      </p>
      <p className="font-sans text-sm text-charcoal-muted">
        Loved by brides and students across Kota. Read our reviews on Google or
        share your own experience.
      </p>
      <a
        href={site.mapsLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 px-6 py-3 font-sans text-[12px] uppercase tracking-luxe text-charcoal transition-colors hover:border-gold hover:text-gold-dark"
      >
        Read Google Reviews <Icon name="arrowRight" className="h-4 w-4" />
      </a>
    </div>
  );
}
