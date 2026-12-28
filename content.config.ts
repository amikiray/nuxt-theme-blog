import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      source: 'blog/**/*.md',
      schema: z.object({
        date: z.union([z.string(), z.date()]).optional(),
        tags: z.union([z.array(z.string()), z.string()]).optional(),
        lang: z.string().optional(),
        draft: z.boolean().optional(),
      }),
    }),
  },
})
