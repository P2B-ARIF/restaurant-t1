import { defineType } from "sanity";

export default defineType({
  name: "teamMember",
  title: "Team Member",
  type: "document",
  fields: [
    {
      name: "name",
      type: "string",
      title: "Full Name",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "role",
      type: "string",
      title: "Role/Title",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "bio",
      type: "text",
      title: "Bio",
      rows: 4,
    },
    {
      name: "quote",
      type: "string",
      title: "Quote",
    },
    {
      name: "funFact",
      type: "string",
      title: "Fun Fact",
    },
    {
      name: "image",
      type: "image",
      title: "Portrait Photo",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alt Text",
        },
      ],
    },
    {
      name: "socialLinks",
      type: "array",
      of: [{ type: "socialLink" }],
      title: "Social Links",
    },
    {
      name: "order",
      type: "number",
      title: "Display Order",
    },
  ],
  orderings: [
    {
      title: "Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      name: "name",
      role: "role",
      media: "image",
    },
    prepare: ({ name, role, media }) => ({
      title: name,
      subtitle: role,
      media,
    }),
  },
});
