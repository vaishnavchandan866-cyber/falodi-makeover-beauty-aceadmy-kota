# Falodi Makeover & Beauty Academy

A premium, world-class website for **Falodi Makeover & Beauty Academy** — a
dual beauty **parlour** + beauty **academy** business in Kota, Rajasthan.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**,
**GSAP + ScrollTrigger** animations, **Supabase** for enquiry submissions, and
an activatable **Payload CMS 3** content layer.

---

## ✨ Design system — "Modern Luxury Minimal"

| Token | Value |
| --- | --- |
| Charcoal | `#1a1a1a` |
| Off-white / Cream | `#FAF7F2` |
| Champagne Gold (accent) | `#C9A961` |
| Soft Blush (secondary) | `#F4E9E4` |
| Headings | Playfair Display (serif) |
| Body | Manrope (sans) |

Design tokens live in `tailwind.config.ts`; global styles in
`src/app/globals.css`.

## 🗂️ Project structure

```
src/
├─ app/                    # App Router pages
│  ├─ page.tsx             # Home (fully built)
│  ├─ services/            # Parlour services (fully built)
│  ├─ academy/             # Academy / courses (fully built)
│  ├─ gallery/             # Filterable masonry + lightbox
│  ├─ about/               # Founder story + why-us
│  ├─ testimonials/        # Testimonial wall (+ optional video)
│  ├─ blog/                # Blog list + [slug] detail (SEO/GEO)
│  ├─ contact/             # Form → Supabase, map, hours
│  ├─ api/enquiry/route.ts # Enquiry API → Supabase
│  ├─ sitemap.ts           # sitemap.xml
│  └─ robots.ts            # robots.txt
├─ components/
│  ├─ Logo.tsx             # Pure-SVG brand mark (<Logo />)
│  ├─ icons.tsx            # Inline SVG icon set
│  ├─ layout/              # Navbar, Footer, floating WhatsApp button
│  ├─ ui/                  # Button, Section, headings
│  ├─ anim/Reveal.tsx      # GSAP scroll-triggered fade-up
│  ├─ features/            # Hero, sliders, carousels, cards, forms
│  └─ seo/JsonLd.tsx       # BeautySalon + LocalBusiness + Course schema
├─ data/                   # Static content (mirrors CMS collections)
└─ lib/                    # site config (NAP), nav, supabase client
cms/                       # Payload CMS 3 scaffold (see below)
supabase/schema.sql        # Enquiries table DDL
```

## 🚀 Getting started

```bash
npm install
cp .env.example .env.local   # fill in values (all optional for local dev)
npm run dev                  # http://localhost:3000
```

The site runs fully on static data in `src/data/*` — **no database or API keys
are required** to develop or build. Supabase and Payload are optional layers you
switch on when ready.

Scripts: `npm run dev` · `npm run build` · `npm run start` · `npm run lint` ·
`npm run type-check`.

## 📩 Supabase (enquiry form)

1. Create a project at [supabase.com](https://supabase.com).
2. Run `supabase/schema.sql` in the SQL editor to create the `enquiries` table.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`.

The Contact form posts to `src/app/api/enquiry/route.ts`. If Supabase isn't
configured, submissions are accepted and logged server-side so the UX still
works during development.

## 🧩 Payload CMS 3 (optional content editing)

The client can self-edit **Services, Courses, Gallery, Testimonials, Blog** and
**Site Settings**. Collection blueprints live in `cms/` and are excluded from
the default build. To activate, follow the step-by-step notes at the top of
`cms/payload.config.ts`.

## 🔍 SEO / GEO

- JSON-LD: `BeautySalon` + `LocalBusiness` (root layout) and `Course` schema
  for every academy course, plus `BlogPosting` + breadcrumbs.
- Metadata, OpenGraph and Twitter cards per page, targeting
  *beauty parlour in Kota*, *bridal makeup Kota*, *beauty academy Kota*,
  *makeup course Kota*.
- Auto-generated `sitemap.xml` and `robots.txt`.
- Consistent **NAP** (Name / Address / Phone) sourced from `src/lib/site.ts`.

> **Add an OG image:** drop a 1200×630 `og-image.jpg` into `public/`.

## 🎬 Animations (GSAP)

- Scroll-triggered fade-up on section entry (`Reveal`).
- Subtle hero parallax on scroll.
- Gold border / image zoom on service & course card hover.
- Respects `prefers-reduced-motion`.

## 🚢 Deploy (Hostinger — Node.js hosting)

```bash
npm run build
npm run start   # respects the PORT env var
```

Set the environment variables from `.env.example` in the Hostinger panel and
point the Node app entry to `npm run start`. Ensure Node ≥ 18.18.

---

© Falodi Makeover & Beauty Academy · Hotel Square 36, Near Rama Krishna Puram,
Kota, Rajasthan 324010 · 099820 11999
