import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    locations: z.array(z.string()),
    // A single year (2024) or a range in quotes ("2022–2023").
    year: z.union([z.number(), z.string()]),
    services: z.array(z.string()),
    subEvents: z.array(z.string()).optional(),
    tagline: z.string(),
    brief: z.string(),
    caseNumber: z.string(),
    // Which section of the Work page this sits in.
    category: z.enum(['commercial', 'event']).default('event'),
    order: z.number(),
    thumbShape: z.enum(['wide', 'tall', 'square']).default('tall'),
    heroImage: z.string(),
    heroAlt: z.string(),
    // CSS object-position for the hero image, e.g. 'center top' to keep faces in frame.
    heroPosition: z.string().default('center'),
    thumbImage: z.string().optional(),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          aspect: z.enum(['4/5', '16/11', '1/1', '3/4', '16/9']).default('4/5'),
          // Which part of the photo stays in view when it is cropped, e.g. 'center top'.
          position: z.string().default('center'),
        })
      )
      .default([]),
    stats: z
      .array(z.object({ value: z.string(), label: z.string().optional() }))
      .optional(),
    videoId: z.string().optional(),
    // Still shown before the hero video plays: the Vimeo thumbnail (default)
    // or this case study's own heroImage.
    videoPoster: z.enum(['vimeo', 'hero']).default('vimeo'),

    // ---- Extended case-study fields (all optional) ----
    // Chapters: each one is a short write-up plus a photo collage.
    // Image shapes drive the collage layout:
    //   feature   = large landscape (2/3 width)
    //   half      = landscape, half width
    //   landscape = landscape, 1/3 width
    //   portrait  = tall, 1/3 width
    chapters: z
      .array(
        z.object({
          title: z.string(),
          body: z.string(),
          // Vimeo films for this chapter. Horizontal films run above the
          // collage (one = full width, two = side by side). A vertical film
          // sits beside the collage. `poster` is a local fallback image used
          // only if the Vimeo thumbnail can't be fetched at build time.
          videos: z
            .array(
              z.object({
                id: z.string(),
                title: z.string(),
                orientation: z.enum(['horizontal', 'vertical']).default('horizontal'),
                poster: z.string().optional(),
              })
            )
            .default([]),
          images: z
            .array(
              z.object({
                src: z.string(),
                alt: z.string(),
                shape: z.enum(['feature', 'half', 'landscape', 'portrait']).default('landscape'),
              })
            )
            .default([]),
        })
      )
      .optional(),
    // What Studio Park handed over, and who did the work.
    // Which part of the thumbnail stays in view on the Work page and homepage, e.g. 'center top'.
    thumbPosition: z.string().default('center'),
    // Hide a case study without deleting it: no page, not listed anywhere.
    draft: z.boolean().default(false),
    // ---- Event case studies (category: event) ----
    // 'video' puts the videoId film at the top as the title video;
    // 'image' (default) leads with the hero photo and plays the film lower down.
    heroStyle: z.enum(['image', 'video']).default('image'),
    // Agency partner credited on the page (optional).
    partner: z.string().optional(),
    // The events covered, for a case study that spans several.
    events: z.array(z.object({
      name: z.string(),
      where: z.string().optional(),
      note: z.string().optional(),
    })).optional(),
    // What Studio Park ran on the ground. If left out, the page lists the
    // services and shows a placeholder under each one on the local site.
    roles: z.array(z.object({ title: z.string(), body: z.string().default('') })).optional(),
    // A client or partner quote.
    quote: z.object({ text: z.string(), attribution: z.string() }).optional(),

    deliverables: z.array(z.string()).optional(),
    credits: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  }),
});

export const collections = { work };
