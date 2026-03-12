import { defineType } from 'sanity'

export default defineType({
  name: 'aboutPage',
  title: 'About Page',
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
      name: 'storySection',
      title: '📖 Origin Story',
      type: 'object',
      fields: [
        {
          name: 'label',
          type: 'string',
          title: 'Label',
        },
        {
          name: 'heading',
          type: 'string',
          title: 'Heading',
        },
        {
          name: 'paragraph1',
          type: 'text',
          title: 'Paragraph 1',
          rows: 3,
        },
        {
          name: 'paragraph2',
          type: 'text',
          title: 'Paragraph 2',
          rows: 3,
        },
        {
          name: 'paragraph3',
          type: 'text',
          title: 'Paragraph 3',
          rows: 3,
        },
        {
          name: 'highlightQuote',
          type: 'string',
          title: 'Pull Quote',
        },
        {
          name: 'images',
          title: 'Story Images (max 4)',
          type: 'array',
          of: [{ type: 'image', options: { hotspot: true } }],
          validation: (Rule) => Rule.max(4),
        },
      ],
    },
    {
      name: 'philosophySection',
      title: '💡 Philosophy & Values',
      type: 'object',
      fields: [
        {
          name: 'label',
          type: 'string',
          title: 'Label',
        },
        {
          name: 'heading',
          type: 'string',
          title: 'Heading',
        },
        {
          name: 'values',
          type: 'array',
          of: [{ type: 'featureItem' }],
          title: 'Values',
        },
      ],
    },
    {
      name: 'timeline',
      title: '📅 Journey Timeline',
      type: 'object',
      fields: [
        {
          name: 'label',
          type: 'string',
          title: 'Label',
        },
        {
          name: 'heading',
          type: 'string',
          title: 'Heading',
        },
        {
          name: 'items',
          type: 'array',
          of: [{ type: 'timelineItem' }],
          title: 'Milestones',
        },
      ],
    },
    {
      name: 'featuredChef',
      title: '👨‍🍳 Featured Chef',
      type: 'reference',
      to: [{ type: 'teamMember' }],
    },
    {
      name: 'cta',
      type: 'ctaSection',
      title: '📣 CTA Section',
    },
    {
      name: 'seo',
      type: 'seoMeta',
      title: '🔍 SEO',
    },
  ],
  preview: {
    prepare: () => ({ title: 'About Page' }),
  },
})
