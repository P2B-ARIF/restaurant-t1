import { defineType } from 'sanity'

export default defineType({
  name: 'galleryPage',
  title: 'Gallery Page',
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
      name: 'instagramSection',
      title: '📸 Instagram Section',
      type: 'object',
      fields: [
        {
          name: 'heading',
          type: 'string',
          title: 'Heading',
        },
        {
          name: 'instagramHandle',
          type: 'string',
          title: 'Instagram Handle',
        },
        {
          name: 'ctaText',
          type: 'string',
          title: 'CTA Text',
        },
        {
          name: 'hashtag',
          type: 'string',
          title: 'Hashtag (e.g. #VerdureBistroDhaka)',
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
    prepare: () => ({ title: 'Gallery Page' }),
  },
})
