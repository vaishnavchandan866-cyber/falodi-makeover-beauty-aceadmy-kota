import type { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  access: { read: () => true },
  upload: {
    staticDir: "media",
    imageSizes: [
      { name: "thumbnail", width: 400, height: 300, position: "centre" },
      { name: "card", width: 900, height: 600, position: "centre" },
      { name: "feature", width: 1600, height: 1200, position: "centre" },
    ],
    mimeTypes: ["image/*"],
  },
  fields: [{ name: "alt", type: "text", required: true }],
};
