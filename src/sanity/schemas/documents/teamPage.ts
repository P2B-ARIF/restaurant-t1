import { defineType } from 'sanity'

export default defineType({
  name: 'teamPage',
  title: 'Team Page',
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
      name: 'cultureSection',
      title: '🌱 Kitchen Culture Section',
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
          name: 'subtext',
          type: 'text',
          title: 'Subtext',
          rows: 2,
        },
        {
          name: 'features',
          type: 'array',
          of: [{ type: 'featureItem' }],
          title: 'Culture Points',
        },
      ],
    },
    {
      name: 'joinCta',
      title: '💼 Join the Team CTA',
      type: 'object',
      fields: [
        {
          name: 'heading',
          type: 'string',
          title: 'Heading',
        },
        {
          name: 'description',
          type: 'text',
          title: 'Description',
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
          title: 'Button Link (mailto: or /careers)',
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
    prepare: () => ({ title: 'Team Page' }),
  },
})
