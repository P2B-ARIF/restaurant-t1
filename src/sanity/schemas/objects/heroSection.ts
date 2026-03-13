import { defineType } from "sanity";

export default defineType({
  name: "heroSection",
  title: "Hero Section",
  type: "object",
  fields: [
    {
      name: "headingLine1",
      type: "string",
      title: "Heading Line 1",
      validation: (Rule) => Rule.required().max(25),
      description: "Maximum 25 characters",
    },
    {
      name: "headingLine2",
      type: "string",
      title: "Heading Line 2",
      validation: (Rule) => Rule.max(25),
      description: "Maximum 25 characters",
    },
    {
      name: "headingAccentLine",
      type: "string",
      title: "Heading Accent Line (sage color)",
      validation: (Rule) => Rule.max(25),
      description: "Maximum 25 characters",
    },
    {
      name: "subtext",
      type: "text",
      title: "Subtext",
      rows: 2,
    },
    {
      name: "backgroundImage",
      type: "image",
      title: "Background Image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alt Text",
        },
      ],
      validation: (Rule) => Rule.required(),
    },
    {
      name: "primaryBtnText",
      type: "string",
      title: "Primary Button Text",
    },
    {
      name: "primaryBtnLink",
      type: "string",
      title: "Primary Button Link",
    },
    {
      name: "secondaryBtnText",
      type: "string",
      title: "Secondary Button Text",
    },
    {
      name: "secondaryBtnLink",
      type: "string",
      title: "Secondary Button Link",
    },
  ],
});
