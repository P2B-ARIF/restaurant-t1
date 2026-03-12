import { defineType } from 'sanity'

export default defineType({
  name: 'stat',
  title: 'Stat',
  type: 'object',
  fields: [
    {
      name: 'value',
      type: 'string',
      title: 'Value (e.g. 45+)',
    },
    {
      name: 'label',
      type: 'string',
      title: 'Label (e.g. Seasonal Dishes)',
    },
  ],
  preview: {
    select: {
      value: 'value',
      label: 'label',
    },
    prepare: ({ value, label }) => ({
      title: `${value ?? ''} — ${label ?? ''}`,
    }),
  },
})
