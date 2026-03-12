import { defineType } from 'sanity'

export default defineType({
  name: 'businessHour',
  title: 'Business Hour',
  type: 'object',
  fields: [
    {
      name: 'day',
      type: 'string',
      options: {
        list: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'openTime',
      type: 'string',
      title: 'Opening Time (e.g. 11:00)',
      hidden: ({ parent }) => parent?.isClosed,
    },
    {
      name: 'closeTime',
      type: 'string',
      title: 'Closing Time (e.g. 23:00)',
      hidden: ({ parent }) => parent?.isClosed,
    },
    {
      name: 'isClosed',
      type: 'boolean',
      title: 'Closed this day?',
      initialValue: false,
    },
  ],
  preview: {
    select: {
      day: 'day',
      open: 'openTime',
      close: 'closeTime',
      closed: 'isClosed',
    },
    prepare: ({ day, open, close, closed }) => ({
      title: day ?? '',
      subtitle: closed ? 'Closed' : `${open ?? ''} – ${close ?? ''}`,
    }),
  },
})
