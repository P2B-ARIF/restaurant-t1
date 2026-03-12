import { defineType } from 'sanity'

export default defineType({
  name: 'restaurantInfo',
  title: 'Restaurant Info',
  type: 'document',
  // @ts-ignore
  __experimental_actions: ['update', 'publish'],
  fields: [
    {
      name: 'name',
      type: 'string',
      title: 'Restaurant Name',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'tagline',
      type: 'string',
      title: 'Tagline',
    },
    {
      name: 'description',
      type: 'text',
      title: 'Short Description',
      rows: 3,
    },
    {
      name: 'established',
      type: 'string',
      title: 'Year Established (e.g. 2021)',
    },
    {
      name: 'phone',
      type: 'string',
      title: 'Phone Number',
    },
    {
      name: 'email',
      type: 'string',
      title: 'Email',
    },
    {
      name: 'address',
      type: 'text',
      title: 'Address',
      description: 'Use newline to split into 2 lines (e.g. "47 Banani Road 11\nDhaka 1213")',
      rows: 2,
    },
    {
      name: 'mapEmbedUrl',
      type: 'url',
      title: 'Google Maps Embed URL',
    },
    {
      name: 'logo',
      type: 'image',
      title: 'Logo',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
        },
      ],
    },
    {
      name: 'businessHours',
      title: 'Business Hours',
      type: 'array',
      of: [{ type: 'businessHour' }],
    },
    {
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      of: [{ type: 'socialLink' }],
    },
    {
      name: 'stats',
      title: 'Key Stats',
      type: 'array',
      of: [{ type: 'stat' }],
      description: 'e.g. 45+ Dishes, 3 Years, 8000+ Guests',
    },
    {
      name: 'features',
      title: 'Why Verdure — Features',
      type: 'array',
      of: [{ type: 'featureItem' }],
    },
    {
      name: 'chefQuote',
      title: 'Chef Quote',
      type: 'object',
      fields: [
        {
          name: 'quoteText',
          type: 'text',
          title: 'Quote',
          rows: 3,
        },
        {
          name: 'author',
          type: 'string',
          title: 'Chef Name',
        },
        {
          name: 'role',
          type: 'string',
          title: 'Chef Role',
        },
        {
          name: 'chefImage',
          type: 'image',
          title: 'Chef Photo',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alt Text',
            },
          ],
        },
        {
          name: 'backgroundImage',
          type: 'image',
          title: 'Section Background',
          options: { hotspot: true },
        },
      ],
    },
    {
      name: 'dresscode',
      type: 'string',
      title: 'Dress Code',
    },
    {
      name: 'cancellationPolicy',
      type: 'text',
      title: 'Cancellation Policy',
      rows: 2,
    },
    {
      name: 'largeGroupNote',
      type: 'string',
      title: 'Large Group Note (e.g. "Groups 10+ call us")',
    },
    {
      name: 'availableTimeSlots',
      title: 'Available Time Slots',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'e.g. 12:00, 13:00, 14:00 ... 22:00',
    },
    {
      name: 'closedDays',
      title: 'Closed Days of Week',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      },
    },
  ],
  preview: {
    select: { title: 'name', subtitle: 'tagline' },
  },
})
