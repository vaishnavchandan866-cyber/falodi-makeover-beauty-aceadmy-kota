export type GalleryCategory = "Bridal" | "Party" | "Student Work" | "Academy Life";

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  /** span hints for the masonry grid */
  tall?: boolean;
};

export const galleryCategories: GalleryCategory[] = [
  "Bridal",
  "Party",
  "Student Work",
  "Academy Life",
];

export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80",
    alt: "Bridal makeup look by Falodi Makeover, Kota",
    category: "Bridal",
    tall: true,
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80",
    alt: "Party makeup glam look",
    category: "Party",
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=80",
    alt: "Student practising makeup at the academy",
    category: "Student Work",
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80",
    alt: "Bridal hair styling",
    category: "Bridal",
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
    alt: "HD makeup portrait",
    category: "Party",
    tall: true,
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1503104834685-7205e8607eb9?auto=format&fit=crop&w=900&q=80",
    alt: "Academy training session in progress",
    category: "Academy Life",
  },
  {
    id: "g7",
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
    alt: "Hairstyling student work",
    category: "Student Work",
    tall: true,
  },
  {
    id: "g8",
    src: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=900&q=80",
    alt: "Skin and facial treatment",
    category: "Party",
  },
  {
    id: "g9",
    src: "https://images.unsplash.com/photo-1522337094846-8a818192de1f?auto=format&fit=crop&w=900&q=80",
    alt: "Beauty academy classroom",
    category: "Academy Life",
  },
  {
    id: "g10",
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80",
    alt: "Nail art design",
    category: "Student Work",
  },
  {
    id: "g11",
    src: "https://images.unsplash.com/photo-1595341595379-cf1cd0fb47d3?auto=format&fit=crop&w=900&q=80",
    alt: "Bridal mehndi design",
    category: "Bridal",
    tall: true,
  },
  {
    id: "g12",
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    alt: "Academy graduation and certification day",
    category: "Academy Life",
  },
];
