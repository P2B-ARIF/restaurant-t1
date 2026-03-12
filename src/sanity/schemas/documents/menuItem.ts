import { defineType } from 'sanity'

export default defineType({
  name: 'menuItem',
  title: 'Menu Item',
  type: 'document',
  fields: [
    {
      name: 'name',
      type: 'string',
      title: 'Dish Name',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: { source: 'name' },
    },
    {
      name: 'description',
      type: 'text',
      title: 'Description',
      rows: 3,
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'price',
      type: 'number',
      title: 'Price (BDT)',
      validation: (Rule) => Rule.required().min(0),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'menuCategory' }],
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'image',
      type: 'image',
      title: 'Dish Image',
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
      name: 'tags',
      title: 'Dietary Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: '🌱 Vegan', value: 'vegan' },
          { title: '🥗 Vegetarian', value: 'vegetarian' },
          { title: '🌶️ Spicy', value: 'spicy' },
          { title: '✨ Seasonal', value: 'seasonal' },
          { title: '🆕 New', value: 'new' },
          { title: '⭐ Signature', value: 'signature' },
          { title: "👨‍🍳 Chef's Special", value: 'chefs-special' },
        ],
      },
    },
    {
      name: 'ingredients',
      type: 'array',
      of: [{ type: 'string' }],
      title: 'Ingredients',
    },
    {
      name: 'prepTime',
      type: 'string',
      title: 'Prep Time (e.g. 15 min)',
    },
    {
      name: 'available',
      type: 'boolean',
      title: 'Available?',
      initialValue: true,
    },
    {
      name: 'featured',
      type: 'boolean',
      title: 'Featured on Home?',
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
    {
      title: 'Price (Low)',
      name: 'priceAsc',
      by: [{ field: 'price', direction: 'asc' }],
    },
    {
      title: 'Newest',
      name: 'createdDesc',
      by: [{ field: '_createdAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      name: 'name',
      category: 'category.name',
      price: 'price',
      media: 'image',
    },
    prepare: ({ name, category, price, media }) => ({
      title: name,
      subtitle: `${category ?? ''} · BDT ${price}`,
      media,
    }),
  },
})
