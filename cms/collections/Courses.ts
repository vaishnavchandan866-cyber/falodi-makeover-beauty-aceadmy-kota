import type { CollectionConfig } from "payload";

export const Courses: CollectionConfig = {
  slug: "courses",
  admin: { useAsTitle: "name", defaultColumns: ["name", "level", "nextBatch", "featured"] },
  access: { read: () => true },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "short", type: "text", required: true },
    { name: "description", type: "textarea", required: true },
    { name: "duration", type: "text", required: true, label: "Duration (e.g. 8 Weeks)" },
    { name: "feeRange", type: "text", required: true, label: "Fee range" },
    { name: "certification", type: "text", required: true },
    { name: "nextBatch", type: "text", required: true, label: "Next batch date" },
    {
      name: "level",
      type: "select",
      required: true,
      options: ["Beginner", "Intermediate", "Advanced", "Professional"],
    },
    { name: "image", type: "upload", relationTo: "media" },
    { name: "featured", type: "checkbox", defaultValue: false },
    {
      name: "syllabus",
      type: "array",
      label: "Syllabus modules",
      fields: [
        { name: "title", type: "text", required: true },
        {
          name: "points",
          type: "array",
          fields: [{ name: "point", type: "text", required: true }],
        },
      ],
    },
  ],
};
