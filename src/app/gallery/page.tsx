import type { Metadata } from "next";
import { PageHero } from "@/components/features/PageHero";
import { Section } from "@/components/ui/Section";
import { GalleryGrid } from "@/components/features/GalleryGrid";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { galleryImages } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery — Bridal Makeup & Academy Work in Kota",
  description:
    "Browse our portfolio of bridal and party makeup, student creations and academy life at Falodi Makeover & Beauty Academy, Kota.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Gallery", url: "/gallery" },
        ]}
      />
      <PageHero
        eyebrow="Portfolio"
        title="Our Gallery"
        intro="A curated look at our makeovers, bridal artistry and the talented students of our academy."
        image="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=2000&q=80"
        crumbs={[{ name: "Gallery", href: "/gallery" }]}
      />
      <Section className="bg-cream">
        <GalleryGrid images={galleryImages} />
      </Section>
    </>
  );
}
