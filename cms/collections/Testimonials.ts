import type { CollectionConfig } from "payload";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  admin: { useAsTitle: "name", defaultColumns: ["name", "type", "rating"] },
  access: { read: () => true },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "role", type: "text", required: true, label: "Role (e.g. Bride, Kota)" },
    {
      name: "type",
      type: "select",
      required: true,
      options: ["client", "student"],
    },
    { name: "quote", type: "textarea", required: true },
    { name: "rating", type: "number", required: true, min: 1, max: 5, defaultValue: 5 },
    { name: "image", type: "upload", relationTo: "media" },
    { name: "videoUrl", type: "text", label: "YouTube embed URL (optional)" },
  ],
};
