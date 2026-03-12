import { defineType } from 'sanity'

export default defineType({
  name: 'contactPage',
  title: 'Contact Page',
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
      name: 'formSection',
      title: '📬 Contact Form Section',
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
      name: 'departments',
      title: '🏢 Departments / Contact Types',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'icon',
              type: 'string',
              title: 'Lucide Icon Name (e.g. UtensilsCrossed)',
            },
            {
              name: 'title',
              type: 'string',
              title: 'Department Title',
            },
            {
              name: 'description',
              type: 'string',
              title: 'Description',
            },
            {
              name: 'contactValue',
              type: 'string',
              title: 'Email or Phone',
            },
            {
              name: 'type',
              type: 'string',
              options: {
                list: ['email', 'phone'],
                layout: 'radio',
              },
            },
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'contactValue',
            },
          },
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
    prepare: () => ({ title: 'Contact Page' }),
  },
})
