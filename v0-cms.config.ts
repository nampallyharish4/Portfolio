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
    skills: defineCollection({
      label: 'Skills',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        items: fields.tags(),
        order: z.number().default(0),
      }),
    }),
    experience: defineCollection({
      label: 'Experience',
      body: false,
      schema: z.object({
        role: z.string().min(1),
        company: z.string().min(1),
        location: z.string().min(1),
        period: z.string().min(1),
        details: fields.tags(),
        order: z.number().default(0),
      }),
    }),
    education: defineCollection({
      label: 'Education',
      body: false,
      schema: z.object({
        degree: z.string().min(1),
        institution: z.string().min(1),
        location: z.string().min(1),
        period: z.string().min(1),
        order: z.number().default(0),
      }),
    }),
    credentials: defineCollection({
      label: 'Credentials',
      body: false,
      schema: z.object({
        name: z.string().min(1),
        issuer: z.string().min(1),
        description: fields.textarea(),
        kind: z.enum(['certification', 'achievement']),
        order: z.number().default(0),
      }),
    }),
    projects: defineCollection({
      label: 'Projects',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        type: fields.textarea(),
        description: fields.textarea(),
        highlights: fields.tags().default([]),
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
