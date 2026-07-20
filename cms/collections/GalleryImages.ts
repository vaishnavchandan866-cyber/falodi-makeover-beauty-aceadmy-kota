import type { CollectionConfig } from "payload";

export const GalleryImages: CollectionConfig = {
  slug: "gallery-images",
  admin: { useAsTitle: "alt", defaultColumns: ["alt", "category"] },
  access: { read: () => true },
  fields: [
    { name: "image", type: "upload", relationTo: "media", required: true },
    { name: "alt", type: "text", required: true, label: "Alt text / caption" },
    {
      name: "category",
      type: "select",
      required: true,
      options: ["Bridal", "Party", "Student Work", "Academy Life"],
    },
    { name: "tall", type: "checkbox", label: "Tall (masonry span)", defaultValue: false },
    { name: "order", type: "number", defaultValue: 0 },
  ],
};
