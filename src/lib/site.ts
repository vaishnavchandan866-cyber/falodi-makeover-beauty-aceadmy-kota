/**
 * Central single source of truth for business info (NAP), links, and SEO
 * defaults. Keep this consistent across every page — Google local SEO rewards
 * NAP (Name / Address / Phone) consistency.
 */

export const site = {
  name: "Falodi Makeover & Beauty Academy",
  shortName: "Falodi Makeover",
  tagline: "Where Beauty Meets Artistry",
  description:
    "Kota's premier beauty parlour & professional beauty academy. Bridal & HD makeup, hair, skin, nails and mehndi — plus certified makeup and beauty courses.",

  // NAP — must stay identical everywhere for local SEO
  address: {
    line1: "Hotel Square 36",
    line2: "Near Rama Krishna Puram",
    city: "Kota",
    state: "Rajasthan",
    postalCode: "324010",
    country: "IN",
    full: "Hotel Square 36, Near Rama Krishna Puram, Kota, Rajasthan 324010",
  },

  geo: {
    latitude: 25.1304028,
    longitude: 75.8253217,
  },

  // Phone / WhatsApp
  phoneDisplay: "099820 11999",
  phoneE164: "+919982011999",
  whatsappNumber: "919982011999",

  email: "hello@falodimakeover.com",

  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://falodimakeover.com",

  hours: [
    { day: "Monday – Saturday", time: "10:00 AM – 8:00 PM" },
    { day: "Sunday", time: "11:00 AM – 6:00 PM" },
  ],

  instagramHandle: "@falodi_makeover_3",

  social: {
    instagram: "https://www.instagram.com/falodi_makeover_3",
    facebook: "https://facebook.com/falodimakeover",
    youtube: "https://youtube.com/@falodimakeover",
  },

  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3612.156397831774!2d75.82532170000002!3d25.130402800000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396f85007d4bbb09%3A0x650bbb65ebcd4aa9!2sFalodi%20Makeover%20%26%20Beauty%20Academy!5e0!3m2!1sen!2sin!4v1784577184646!5m2!1sen!2sin",

  mapsLink: "https://maps.google.com/?q=Falodi+Makeover+%26+Beauty+Academy+Kota",
} as const;

/** Build a WhatsApp click-to-chat deep link with a prefilled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const telLink = `tel:${site.phoneE164}`;
