import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

// One markdown file per project. Body sections, in order:
// "What and why", "How it's built", "How it's verified" (validated claims only), "Status".
const work = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      status: z.enum(["in-progress", "done"]),
      // Last meaningful change to the work itself. Leave it out when no such date is on record.
      updated: z.coerce.date().optional(),
      // Start month from info-doc canonical dates (YYYY-MM); shown as the source designation.
      started: z.string().regex(/^\d{4}-\d{2}$/),
      // Optional measured facts for the open cutout (validated claims only).
      readout: z.array(z.object({ label: z.string(), value: z.string() })).max(3).optional(),
      // Lower numbers come first. Leave room at the top for the embedded project.
      order: z.number(),
      repo: z.url().optional(),
      media: z
        .object({
          type: z.enum(["image", "video"]),
          src: z.union([image(), z.string()]),
          poster: image().optional(),
          alt: z.string(),
        })
        .optional(),
      stack: z.array(z.string()).max(4),
      // Signature visual on the landing page: a drawn component or the entry's media.
      visual: z.enum(["thrust-curve", "schematic", "image", "video"]).optional(),
    }),
});

// Personal section text. Renders only when the file has a body. The readout rows sit beside it.
const about = defineCollection({
  loader: glob({ pattern: "about.md", base: "./src/content" }),
  schema: z.object({
    readout: z.array(z.object({ label: z.string(), value: z.string() })).max(4).optional(),
  }),
});

// Photos and videos with captions. The section renders only when at least one entry exists.
const photos = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/photos" }),
  schema: ({ image }) =>
    z.object({
      caption: z.string(),
      // Short place label shown above the caption.
      place: z.string().optional(),
      order: z.number(),
      media: z.object({
        type: z.enum(["image", "video"]),
        // image: a path into src/assets/photos; video: a path under public/ (MP4, with a WebM beside it)
        src: z.union([image(), z.string()]),
        poster: image().optional(),
        alt: z.string(),
      }),
    }),
});

const experience = defineCollection({
  loader: file("./src/content/experience.yaml"),
  schema: ({ image }) =>
    z.object({
      org: z.string(),
      title: z.string(),
      start: z.string(),
      end: z.string(),
      line: z.string(),
      order: z.number(),
      logo: image().optional(),
      // Optical size correction for logos whose files carry extra empty space (1 = no change).
      logoScale: z.number().default(1),
      // Company website; the logo links to it.
      url: z.url().optional(),
      // Shown in place of a logo when there isn't one.
      initials: z.string().optional(),
    }),
});

export const collections = { work, about, photos, experience };
