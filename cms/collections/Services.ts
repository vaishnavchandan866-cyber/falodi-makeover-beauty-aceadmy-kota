import type { CollectionConfig } from "payload";

export const Services: CollectionConfig = {
  slug: "services",
  admin: { useAsTitle: "name", defaultColumns: ["name", "priceFrom", "featured"] },
  access: { read: () => true },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "short", type: "text", required: true, label: "Short one-liner" },
    { name: "description", type: "textarea", required: true },
    {
      name: "icon",
      type: "select",
      required: true,
      defaultValue: "sparkle",
      options: [
        "crown",
        "sparkle",
        "spray",
        "scissors",
        "leaf",
        "gem",
        "flower",
        "calendar",
      ],
    },
    { name: "image", type: "upload", relationTo: "media" },
    { name: "priceFrom", type: "text", label: "Price from (e.g. ₹8,000)" },
    { name: "featured", type: "checkbox", defaultValue: false },
    { name: "order", type: "number", defaultValue: 0 },
  ],
};
