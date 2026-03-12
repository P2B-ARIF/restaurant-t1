import { defineType } from 'sanity'

export default defineType({
  name: 'menuPage',
  title: 'Menu Page',
  type: 'document',
  // @ts-ignore
  __experimental_actions: ['update', 'publish'],
  fields: [
    {
      name: 'hero',
      type: 'heroSection',
      title: '🏠 Hero',
    },
    {
      name: 'seasonalBadge',
      type: 'string',
      title: '🌱 Seasonal Badge (e.g. Spring 2025 Menu)',
    },
    {
      name: 'chefSpecial',
      title: "👨‍🍳 Chef's Special Spotlight",
      type: 'reference',
      to: [{ type: 'menuItem' }],
    },
    {
      name: 'dietaryGuide',
      title: '🏷️ Dietary Guide Section',
      type: 'object',
      fields: [
        {
          name: 'heading',
          type: 'string',
          title: 'Heading',
        },
        {
          name: 'subtext',
          type: 'text',
          title: 'Subtext',
          rows: 2,
        },
      ],
    },
    {
      name: 'seasonNote',
      title: '📋 Season Note CTA',
      type: 'object',
      fields: [
        {
          name: 'heading',
          type: 'string',
          title: 'Heading',
        },
        {
          name: 'text',
          type: 'text',
          title: 'Text',
          rows: 2,
        },
        {
          name: 'btnText',
          type: 'string',
          title: 'Button Text',
        },
        {
          name: 'btnLink',
          type: 'string',
          title: 'Button Link',
        },
      ],
    },
    {
      name: 'seo',
      type: 'seoMeta',
      title: '🔍 SEO',
    },
  ],
  preview: {
    prepare: () => ({ title: 'Menu Page' }),
  },
})
