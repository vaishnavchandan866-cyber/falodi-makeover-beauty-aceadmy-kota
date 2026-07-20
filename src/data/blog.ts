/**
 * Blog posts. Mirrors the Payload `BlogPosts` collection. Content here is
 * lightweight Markdown-ish plain paragraphs used by the static blog until the
 * client starts publishing from the CMS. Written for local SEO / GEO — every
 * post targets a Kota-related beauty query.
 */

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  author: string;
  date: string; // ISO
  readingTime: string;
  tags: string[];
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "best-bridal-makeup-kota",
    title: "How to Choose the Best Bridal Makeup Artist in Kota",
    excerpt:
      "From trial sessions to product quality — a practical checklist for brides in Kota looking for flawless, long-lasting bridal makeup.",
    cover:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=80",
    author: "Falodi Makeover Team",
    date: "2026-06-10",
    readingTime: "5 min read",
    tags: ["Bridal", "Makeup", "Kota"],
    body: [
      "Your wedding day deserves a makeup artist who understands your skin, your outfit and the long hours ahead. In Kota, where celebrations run from morning rituals to late-night receptions, longevity and photograph-ready finish matter as much as the look itself.",
      "Always book a trial. A trial lets you see how the makeup settles on your skin over a few hours, test the shade match under different lighting, and communicate the exact look you want — soft glam, traditional or HD.",
      "Ask about the products. Premium, HD and airbrush-grade products photograph beautifully and resist sweat and tears. At Falodi Makeover we use professional long-wear ranges chosen for Rajasthan's climate.",
      "Finally, look at real client work and reviews. A strong local portfolio of Kota brides tells you far more than stock imagery. Book your bridal trial with us to see the difference in person.",
    ],
  },
  {
    slug: "makeup-course-career-kota",
    title: "Is a Makeup Course Worth It? Careers After Beauty Academy in Kota",
    excerpt:
      "A certified makeup course can open doors to freelancing, salon work and your own studio. Here's what a career in beauty really looks like.",
    cover:
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=80",
    author: "Falodi Makeover Team",
    date: "2026-05-22",
    readingTime: "6 min read",
    tags: ["Academy", "Career", "Kota"],
    body: [
      "The beauty industry in Rajasthan is booming, and skilled makeup artists are in demand for weddings, events and photoshoots year-round. A professional, certified course is the fastest way to turn a passion into a paying career.",
      "Graduates of our academy go on to freelance for bridal seasons, join established salons, or launch their own studios. Certification builds client trust and helps you command professional rates from day one.",
      "The right course teaches more than technique — it covers hygiene, client consultation, pricing and social-media branding, all essential to building a sustainable business.",
      "If you're considering a career in beauty in Kota, our Advanced & Bridal Makeup course and six-month Diploma include placement assistance and portfolio shoots to get you started.",
    ],
  },
  {
    slug: "pre-bridal-skincare-timeline",
    title: "The 3-Month Pre-Bridal Skincare Timeline Every Bride Needs",
    excerpt:
      "Glowing bridal skin doesn't happen overnight. Follow this month-by-month pre-bridal plan for a natural, camera-ready glow.",
    cover:
      "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1200&q=80",
    author: "Falodi Makeover Team",
    date: "2026-04-30",
    readingTime: "4 min read",
    tags: ["Skincare", "Pre-Bridal", "Kota"],
    body: [
      "The secret to radiant bridal skin is consistency, started early. Beginning your skincare journey three months before the wedding gives treatments time to work and your skin time to settle.",
      "Month 3: Focus on deep cleansing, hydration and treating specific concerns like pigmentation or acne with professional facials.",
      "Month 2: Introduce brightening and de-tan treatments, along with body polishing. Keep hydration high and protect against sun exposure.",
      "Month 1: Gentle, nourishing facials only — no harsh new treatments close to the date. Our pre-bridal packages schedule every session for you, so all you have to do is glow.",
    ],
  },
];
