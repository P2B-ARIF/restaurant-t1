import { defineType } from 'sanity'

export default defineType({
  name: 'seoMeta',
  title: 'SEO Settings',
  type: 'object',
  fields: [
    {
      name: 'metaTitle',
      type: 'string',
      title: 'Meta Title (max 60)',
      validation: (Rule) => Rule.max(60),
    },
    {
      name: 'metaDescription',
      type: 'text',
      title: 'Meta Description (max 160)',
      rows: 2,
      validation: (Rule) => Rule.max(160),
    },
    {
      name: 'ogImage',
      type: 'image',
      title: 'OG Share Image (1200×630)',
    },
  ],
})
