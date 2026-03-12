import { defineType } from 'sanity'

export default defineType({
  name: 'faqItem',
  title: 'FAQ Item',
  type: 'object',
  fields: [
    {
      name: 'question',
      type: 'string',
      title: 'Question',
    },
    {
      name: 'answer',
      type: 'text',
      title: 'Answer',
      rows: 3,
    },
  ],
  preview: {
    select: {
      question: 'question',
    },
    prepare: ({ question }) => ({
      title: question ?? '',
    }),
  },
})
