import { z } from 'zod';
import { defineCollection, defineConfig, fields } from 'v0-cms/config';

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: 'Profile',
      body: false,
      schema: z.object({
        portrait: fields.image(),
        heroIntro: fields.textarea(),
        aboutLead: fields.textarea(),
        aboutDetail: fields.textarea(),
      }),
    }),
    projects: defineCollection({
      label: 'Projects',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        type: fields.textarea(),
        description: fields.textarea(),
        technologies: fields.tags(),
        githubUrl: fields.url().optional(),
        liveUrl: fields.url().optional(),
        image: fields.image(),
        tone: z.enum(['project-sky', 'project-rust', 'project-olive']).default('project-sky'),
        status: z.enum(['featured', 'archive']).default('featured'),
        order: z.number().default(0),
      }),
    }),
  },
});
