import type { CollectionConfig } from "payload";

export const BlogPosts: CollectionConfig = {
  slug: "blog-posts",
  admin: { useAsTitle: "title", defaultColumns: ["title", "date", "author"] },
  access: { read: () => true },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "excerpt", type: "textarea", required: true },
    { name: "cover", type: "upload", relationTo: "media" },
    { name: "author", type: "text", required: true, defaultValue: "Falodi Makeover Team" },
    { name: "date", type: "date", required: true },
    { name: "readingTime", type: "text", label: "e.g. 5 min read" },
    {
      name: "tags",
      type: "array",
      fields: [{ name: "tag", type: "text", required: true }],
    },
    { name: "body", type: "richText", required: true },
    {
      name: "seo",
      type: "group",
      fields: [
        { name: "metaTitle", type: "text" },
        { name: "metaDescription", type: "textarea" },
      ],
    },
  ],
};
