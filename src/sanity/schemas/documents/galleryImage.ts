import { defineType } from 'sanity'

export default defineType({
  name: 'galleryImage',
  title: 'Gallery Image',
  type: 'document',
  fields: [
    {
      name: 'image',
      type: 'image',
      title: 'Image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
          validation: (Rule) => Rule.required(),
        },
      ],
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'title',
      type: 'string',
      title: 'Title',
    },
    {
      name: 'category',
      type: 'string',
      title: 'Category',
      options: {
        list: ['food', 'space', 'people', 'events'],
        layout: 'radio',
      },
    },
    {
      name: 'orientation',
      type: 'string',
      title: 'Grid Span',
      options: {
        list: [
          { title: 'Normal (1×1)', value: 'normal' },
          { title: 'Wide (2×1)', value: 'landscape' },
          { title: 'Tall (1×2)', value: 'portrait' },
        ],
        layout: 'radio',
      },
      initialValue: 'normal',
    },
    {
      name: 'featured',
      type: 'boolean',
      title: 'Show on Homepage?',
      initialValue: false,
    },
    {
      name: 'order',
      type: 'number',
      title: 'Display Order',
    },
  ],
  orderings: [
    {
      title: 'Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      media: 'image',
    },
    prepare: ({ title, category, media }) => ({
      title: title ?? 'Untitled',
      subtitle: category,
      media,
    }),
  },
})
