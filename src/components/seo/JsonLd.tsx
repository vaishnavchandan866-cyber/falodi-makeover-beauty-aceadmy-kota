import { site } from "@/lib/site";
import { courses } from "@/data/courses";

function JsonLdScript({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD is trusted, statically generated content
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** BeautySalon + LocalBusiness schema. Render once in the root layout. */
export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["BeautySalon", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    image: `${site.url}/og-image.jpg`,
    url: site.url,
    telephone: site.phoneE164,
    email: site.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "11:00",
        closes: "18:00",
      },
    ],
    sameAs: [site.social.instagram, site.social.facebook, site.social.youtube],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Beauty Services",
      itemListElement: [
        "Bridal Makeup",
        "Party Makeup",
        "HD & Airbrush Makeup",
        "Hair Styling",
        "Skin & Facial",
        "Nail Art",
        "Mehndi",
      ].map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s },
      })),
    },
  };
  return <JsonLdScript data={data} />;
}

/** Course schema for every academy course. */
export function CoursesJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": courses.map((c) => ({
      "@type": "Course",
      name: c.name,
      description: c.description,
      provider: {
        "@type": "Organization",
        name: site.name,
        sameAs: site.url,
      },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "onsite",
        courseWorkload: c.duration,
        location: {
          "@type": "Place",
          name: site.name,
          address: site.address.full,
        },
        startDate: c.nextBatch,
      },
    })),
  };
  return <JsonLdScript data={data} />;
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.url}`,
    })),
  };
  return <JsonLdScript data={data} />;
}
