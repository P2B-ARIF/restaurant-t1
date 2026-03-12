import { defineType } from 'sanity'

export default defineType({
  name: 'reservationPage',
  title: 'Reservation Page',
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
      name: 'privateDining',
      title: '🎉 Private Dining Section',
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
          rows: 3,
        },
        {
          name: 'features',
          type: 'array',
          of: [{ type: 'string' }],
          title: 'Feature List',
        },
        {
          name: 'image',
          type: 'image',
          title: 'Image',
          options: { hotspot: true },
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
      name: 'faq',
      title: '❓ FAQ Items',
      type: 'array',
      of: [{ type: 'faqItem' }],
    },
    {
      name: 'seo',
      type: 'seoMeta',
      title: '🔍 SEO',
    },
  ],
  preview: {
    prepare: () => ({ title: 'Reservation Page' }),
  },
})
