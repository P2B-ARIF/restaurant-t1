import { defineType } from 'sanity'

export default defineType({
  name: 'timelineItem',
  title: 'Timeline Item',
  type: 'object',
  fields: [
    {
      name: 'year',
      type: 'string',
      title: 'Year (e.g. 2021)',
    },
    {
      name: 'title',
      type: 'string',
      title: 'Milestone Title',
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
      year: 'year',
      title: 'title',
    },
    prepare: ({ year, title }) => ({
      title: year ?? '',
      subtitle: title ?? '',
    }),
  },
})
