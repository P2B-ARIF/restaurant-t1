import { defineType } from 'sanity'

export default defineType({
  name: 'featureItem',
  title: 'Feature Item',
  type: 'object',
  fields: [
    {
      name: 'number',
      type: 'string',
      title: 'Display Number (e.g. 01)',
    },
    {
      name: 'title',
      type: 'string',
      title: 'Title',
    },
    {
      name: 'description',
      type: 'text',
      title: 'Description',
      rows: 2,
    },
  ],
  preview: {
    select: {
      number: 'number',
      title: 'title',
    },
    prepare: ({ number, title }) => ({
      title: `${number ?? ''} — ${title ?? ''}`,
    }),
  },
})
