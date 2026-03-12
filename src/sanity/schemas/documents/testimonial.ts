import { defineType } from 'sanity'

export default defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    {
      name: 'name',
      type: 'string',
      title: 'Guest Name',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'review',
      type: 'text',
      title: 'Review Text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'rating',
      type: 'number',
      title: 'Rating (1–5)',
      validation: (Rule) => Rule.required().min(1).max(5),
    },
    {
      name: 'source',
      type: 'string',
      title: 'Source',
      options: {
        list: ['google', 'tripadvisor', 'instagram', 'direct'],
        layout: 'radio',
      },
    },
    {
      name: 'date',
      type: 'string',
      title: 'Date (e.g. March 2025)',
    },
    {
      name: 'featured',
      type: 'boolean',
      title: 'Featured?',
      initialValue: false,
    },
  ],
  preview: {
    select: {
      name: 'name',
      rating: 'rating',
      source: 'source',
    },
    prepare: ({ name, rating, source }) => ({
      title: name,
      subtitle: `${'⭐'.repeat(rating || 0)} · ${source || 'Unknown'}`,
    }),
  },
})
