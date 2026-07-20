/**
 * Academy courses. Mirrors the Payload `Courses` collection. Each course
 * carries the fields needed for the card UI and for Course JSON-LD schema.
 */

export type Course = {
  slug: string;
  name: string;
  short: string;
  description: string;
  duration: string;
  feeRange: string;
  certification: string;
  nextBatch: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Professional";
  image: string;
  syllabus: { title: string; points: string[] }[];
  featured?: boolean;
};

export const courses: Course[] = [
  {
    slug: "basic-makeup",
    name: "Basic Makeup Course",
    short: "Your foundation in professional makeup",
    description:
      "Master the fundamentals of makeup — skin prep, colour theory, base, eyes and everyday-to-party looks. Perfect for beginners and self-makeup enthusiasts.",
    duration: "4 Weeks",
    feeRange: "₹15,000 – ₹20,000",
    certification: "Certificate of Completion",
    nextBatch: "1 August 2026",
    level: "Beginner",
    image:
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    syllabus: [
      {
        title: "Foundations",
        points: [
          "Hygiene, tools & product knowledge",
          "Skin types & prep / priming",
          "Colour theory & undertones",
        ],
      },
      {
        title: "Base & Eyes",
        points: [
          "Foundation, concealing & contouring",
          "Basic eye makeup & lashes",
          "Blush, highlight & lip finishing",
        ],
      },
      {
        title: "Looks & Practice",
        points: ["Day & party looks", "Self-makeup mastery", "Model practical"],
      },
    ],
  },
  {
    slug: "advanced-bridal-makeup",
    name: "Advanced & Bridal Makeup",
    short: "Become a professional bridal artist",
    description:
      "An intensive, portfolio-building course covering HD, airbrush and bridal artistry, draping and business skills to launch your career as a bridal makeup artist.",
    duration: "8 Weeks",
    feeRange: "₹35,000 – ₹50,000",
    certification: "Professional Diploma Certificate",
    nextBatch: "16 August 2026",
    level: "Advanced",
    image:
      "https://images.unsplash.com/photo-1503104834685-7205e8607eb9?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    syllabus: [
      {
        title: "Advanced Techniques",
        points: [
          "HD & airbrush makeup",
          "Cut-crease, smokey & glitter eyes",
          "Contour, colour-correction & highlighting",
        ],
      },
      {
        title: "Bridal Mastery",
        points: [
          "Traditional, engagement & reception looks",
          "Saree & dupatta draping",
          "Bridal hair styling basics",
        ],
      },
      {
        title: "Career & Business",
        points: [
          "Building a portfolio",
          "Client consultation & pricing",
          "Social media & branding",
        ],
      },
    ],
  },
  {
    slug: "hair-styling",
    name: "Hair Styling Course",
    short: "Master braids, updos & bridal hair",
    description:
      "Learn professional hairstyling — blow-dry, curls, braids and elegant bridal updos — with hands-on practice on live models.",
    duration: "3 Weeks",
    feeRange: "₹12,000 – ₹18,000",
    certification: "Certificate of Completion",
    nextBatch: "8 August 2026",
    level: "Intermediate",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
    syllabus: [
      {
        title: "Fundamentals",
        points: ["Tools & heat styling", "Blow-dry & curls", "Sectioning & prep"],
      },
      {
        title: "Braids & Updos",
        points: ["Classic & fishtail braids", "Buns & chignons", "Floral bridal updos"],
      },
    ],
  },
  {
    slug: "nail-art",
    name: "Nail Art Course",
    short: "Gel, extensions & creative art",
    description:
      "A practical nail technician course covering manicure, gel polish, extensions and creative nail art design to build a salon-ready skillset.",
    duration: "2 Weeks",
    feeRange: "₹10,000 – ₹15,000",
    certification: "Certificate of Completion",
    nextBatch: "4 August 2026",
    level: "Beginner",
    image:
      "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=80",
    syllabus: [
      {
        title: "Nail Care",
        points: ["Manicure & pedicure", "Cuticle & shape work", "Gel polish application"],
      },
      {
        title: "Art & Extensions",
        points: ["Acrylic & gel extensions", "Hand-painted art", "3D & embellishments"],
      },
    ],
  },
  {
    slug: "diploma-in-beauty",
    name: "Diploma in Beauty & Cosmetology",
    short: "The complete professional pathway",
    description:
      "Our flagship all-in-one diploma — makeup, hair, skin, nails and salon management — designed to make you a fully qualified, job-ready beauty professional.",
    duration: "6 Months",
    feeRange: "₹80,000 – ₹1,20,000",
    certification: "Professional Diploma + Placement Assistance",
    nextBatch: "1 September 2026",
    level: "Professional",
    image:
      "https://images.unsplash.com/photo-1522337094846-8a818192de1f?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    syllabus: [
      {
        title: "Makeup Artistry",
        points: ["Basic to bridal makeup", "HD & airbrush", "Portfolio shoots"],
      },
      {
        title: "Hair & Skin",
        points: ["Complete hairstyling", "Facials & skin treatments", "Advanced skincare"],
      },
      {
        title: "Nails & Management",
        points: ["Full nail technology", "Salon & business management", "Placement support"],
      },
    ],
  },
];

export const featuredCourses = courses.filter((c) => c.featured);
