import { defineType } from 'sanity'

export default defineType({
  name: 'menuCategory',
  title: 'Menu Category',
  type: 'document',
  fields: [
    {
      name: 'name',
      type: 'string',
      title: 'Name',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: { source: 'name' },
    },
    {
      name: 'emoji',
      type: 'string',
      title: 'Emoji (e.g. 🥗)',
    },
    {
      name: 'description',
      type: 'string',
      title: 'Short Description',
    },
    {
      name: 'order',
      type: 'number',
      title: 'Display Order',
    },
    {
      name: 'isActive',
      type: 'boolean',
      title: 'Active?',
      initialValue: true,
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
      name: 'name',
      emoji: 'emoji',
    },
    prepare: ({ name, emoji }) => ({
      title: `${emoji ?? ''} ${name}`,
    }),
  },
})
