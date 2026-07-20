/**
 * Payload CMS 3 configuration for Falodi Makeover & Beauty Academy.
 *
 * This is an activatable scaffold. The main site runs on static data in
 * `src/data/*` so it builds without a database. To enable the CMS:
 *
 *   1. Install deps:
 *        npm i payload @payloadcms/next @payloadcms/db-postgres \
 *              @payloadcms/richtext-lexical sharp graphql
 *   2. Provision Postgres and set DATABASE_URI + PAYLOAD_SECRET in .env
 *   3. Move this folder to `src/` (or add a path alias), remove the
 *      `cms/**` line from tsconfig.json `exclude`, and wrap next.config with
 *      `withPayload(...)` from `@payloadcms/next/withPayload`.
 *   4. Add the admin route group `src/app/(payload)` per the Payload docs and
 *      point your frontend loaders at the Payload Local API.
 *
 * Until then these files serve as the collection blueprint and document the
 * exact shape of the content the client will edit.
 */
import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";

import { Services } from "./collections/Services";
import { Courses } from "./collections/Courses";
import { GalleryImages } from "./collections/GalleryImages";
import { Testimonials } from "./collections/Testimonials";
import { BlogPosts } from "./collections/BlogPosts";
import { Media } from "./collections/Media";
import { SiteSettings } from "./globals/SiteSettings";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  admin: {
    meta: {
      titleSuffix: "— Falodi Makeover Admin",
    },
  },
  collections: [
    Services,
    Courses,
    GalleryImages,
    Testimonials,
    BlogPosts,
    Media,
  ],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI || "" },
  }),
});
