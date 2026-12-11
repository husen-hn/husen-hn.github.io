import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/blog",
  }),
  schema: z.object({
    lang: z.enum(["en", "fa"]),
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    readTime: z.number(),
    category: z.string(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog };
