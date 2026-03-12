import { defineType } from 'sanity'

export default defineType({
  name: 'socialLink',
  title: 'Social Link',
  type: 'object',
  fields: [
    {
      name: 'platform',
      type: 'string',
      options: {
        list: ['instagram', 'facebook', 'twitter', 'tripadvisor'],
      },
    },
    {
      name: 'url',
      type: 'url',
      title: 'URL',
    },
    {
      name: 'handle',
      type: 'string',
      title: 'Handle (e.g. @verdurebistro)',
    },
  ],
  preview: {
    select: {
      platform: 'platform',
      handle: 'handle',
    },
    prepare: ({ platform, handle }) => ({
      title: platform ?? '',
      subtitle: handle ?? '',
    }),
  },
})
