/**
 * Parlour services. This mirrors the Payload `Services` collection so the
 * client can move it to the CMS later without changing the UI. Icons are
 * lightweight inline SVG keys resolved in components/icons.tsx.
 */

export type Service = {
  slug: string;
  name: string;
  short: string;
  description: string;
  icon: string;
  image: string;
  priceFrom?: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "bridal-makeup",
    name: "Bridal Makeup",
    short: "Timeless looks for your big day",
    description:
      "Signature bridal artistry — from soft romantic glam to bold traditional looks. Long-wear HD products, custom skin prep and draping, so you look flawless from the mandap to the last dance.",
    icon: "crown",
    image:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=80",
    priceFrom: "₹8,000",
    featured: true,
  },
  {
    slug: "party-makeup",
    name: "Party & Engagement Makeup",
    short: "Turn heads at every celebration",
    description:
      "Camera-ready glam for engagements, receptions, sangeet and parties. A polished, radiant finish tailored to your outfit and the occasion.",
    icon: "sparkle",
    image:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80",
    priceFrom: "₹3,500",
    featured: true,
  },
  {
    slug: "hd-airbrush-makeup",
    name: "HD & Airbrush Makeup",
    short: "Feather-light, high-definition finish",
    description:
      "Airbrush and HD techniques for a weightless, second-skin finish that photographs beautifully under any lighting — ideal for shoots and premium events.",
    icon: "spray",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80",
    priceFrom: "₹5,000",
    featured: true,
  },
  {
    slug: "hair-styling",
    name: "Hair Styling",
    short: "Braids, buns, curls & blowouts",
    description:
      "From sleek blowouts to intricate bridal updos and floral braids. Hairstyling that completes your look and holds all day.",
    icon: "scissors",
    image:
      "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=80",
    priceFrom: "₹1,500",
  },
  {
    slug: "skin-facial",
    name: "Skin & Facial",
    short: "Glow-boosting facials & clean-ups",
    description:
      "Result-driven facials, clean-ups and skin treatments to prep and pamper your skin — hydration, brightening and de-tan care.",
    icon: "leaf",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
    priceFrom: "₹1,200",
  },
  {
    slug: "nail-art",
    name: "Nail Art",
    short: "Gel, extensions & custom art",
    description:
      "Gel polish, extensions and hand-painted nail art. Trend-led designs crafted to match your outfit and mood.",
    icon: "gem",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80",
    priceFrom: "₹800",
  },
  {
    slug: "mehndi",
    name: "Mehndi",
    short: "Bridal & festive henna artistry",
    description:
      "Intricate bridal, Arabic and festive mehndi designs applied by experienced artists with rich, long-lasting stain.",
    icon: "flower",
    image:
      "https://images.unsplash.com/photo-1595341595379-cf1cd0fb47d3?auto=format&fit=crop&w=1200&q=80",
    priceFrom: "₹1,000",
  },
  {
    slug: "pre-bridal-packages",
    name: "Pre-Bridal Packages",
    short: "Countdown-to-wedding glow plans",
    description:
      "Curated multi-session packages — facials, body polishing, hair spa and skin treatments — scheduled across the weeks before your wedding for a radiant, camera-ready glow.",
    icon: "calendar",
    image:
      "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1200&q=80",
    priceFrom: "₹12,000",
  },
];

export const featuredServices = services.filter((s) => s.featured);
