import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    image: z.string().optional(),
    pubDate: z.iso.datetime({ offset: true }),
    updatedDate: z.iso.datetime({ offset: true }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
