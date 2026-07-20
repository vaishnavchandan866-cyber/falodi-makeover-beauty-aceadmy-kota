import type { GlobalConfig } from "payload";

/**
 * Single global for editable site-wide settings — phone, address, social
 * links and hero content. Mirrors src/lib/site.ts so the frontend can read
 * either source.
 */
export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  access: { read: () => true },
  fields: [
    {
      name: "contact",
      type: "group",
      fields: [
        { name: "phoneDisplay", type: "text" },
        { name: "phoneE164", type: "text" },
        { name: "whatsappNumber", type: "text" },
        { name: "email", type: "text" },
      ],
    },
    {
      name: "address",
      type: "group",
      fields: [
        { name: "line1", type: "text" },
        { name: "line2", type: "text" },
        { name: "city", type: "text" },
        { name: "state", type: "text" },
        { name: "postalCode", type: "text" },
      ],
    },
    {
      name: "social",
      type: "group",
      fields: [
        { name: "instagram", type: "text" },
        { name: "facebook", type: "text" },
        { name: "youtube", type: "text" },
      ],
    },
    {
      name: "hero",
      type: "group",
      fields: [
        { name: "heading", type: "text" },
        { name: "subheading", type: "textarea" },
        { name: "backgroundImage", type: "upload", relationTo: "media" },
      ],
    },
  ],
};
