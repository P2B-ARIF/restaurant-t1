import { defineType } from "sanity";

export default defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  // @ts-ignore
  __experimental_actions: ["update", "publish"],
  fields: [
    {
      name: "hero",
      type: "heroSection",
      title: "🏠 Hero",
    },
    {
      name: "marqueeItems",
      title: "📢 Marquee Strip Items",
      type: "array",
      of: [{ type: "string" }],
      description:
        'Scrolling items separated — e.g. "Seasonal Menu", "Fresh Daily"',
    },
    {
      name: "aboutSnippet",
      title: "📖 About Snippet",
      type: "object",
      fields: [
        {
          name: "label",
          type: "string",
          title: "Section Label",
        },
        {
          name: "heading",
          type: "string",
          title: "Heading",
        },
        {
          name: "paragraph1",
          type: "text",
          title: "Paragraph 1",
          rows: 3,
        },
        {
          name: "paragraph2",
          type: "text",
          title: "Paragraph 2",
          rows: 3,
        },
        {
          name: "image",
          type: "image",
          title: "Image",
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
          name: "btnText",
          type: "string",
          title: "Link Text",
          description:
            'Enter the text for the button that links to the Team page (e.g., "View Our Team").',
        },
        {
          name: "stats",
          title: "Statistics Section",
          type: "array",
          description:
            "Add, remove, or reorder the statistics displayed on the page.",
          of: [
            {
              type: "object",
              name: "statItem",
              title: "Stat Item",
              fields: [
                {
                  name: "value",
                  type: "string",
                  title: "Value",
                  description: "Example: 14+, 3, or 50+",
                },
                {
                  name: "label",
                  type: "string",
                  title: "Label",
                  description:
                    "Example: Years of Excellence, Michelin Stars, etc.",
                },
              ],
              preview: {
                select: {
                  title: "label",
                  subtitle: "value",
                },
              },
            },
          ],
        },
      ],
    },
    {
      name: "featuredMenuSection",
      title: "🍽️ Featured Menu Section",
      type: "object",
      fields: [
        {
          name: "label",
          type: "string",
          title: "Label",
        },
        {
          name: "heading",
          type: "string",
          title: "Heading",
        },
        {
          name: "subtext",
          type: "string",
          title: "Subtext",
        },
        {
          name: "featuredItems",
          title: "Featured Dishes (max 6)",
          type: "array",
          of: [{ type: "reference", to: [{ type: "menuItem" }] }],
          validation: (Rule) => Rule.max(6),
        },
      ],
    },
    {
      name: "galleryPreviewSection",
      title: "🖼️ Gallery Preview",
      type: "object",
      fields: [
        {
          name: "label",
          type: "string",
          title: "Label",
        },
        {
          name: "heading",
          type: "string",
          title: "Heading",
        },
        {
          name: "featuredImages",
          title: "Preview Images (max 8)",
          type: "array",
          of: [{ type: "reference", to: [{ type: "galleryImage" }] }],
          validation: (Rule) => Rule.max(8),
        },
      ],
    },
    {
      name: "reservationCta",
      title: "📅 Reservation CTA",
      type: "object",
      fields: [
        {
          name: "heading",
          type: "string",
          title: "Heading",
        },
        {
          name: "subtext",
          type: "text",
          title: "Subtext",
          rows: 2,
        },
        {
          name: "tableAvailText",
          type: "string",
          title: "Table Availability (e.g. 3–4)",
        },
        {
          name: "backgroundImage",
          type: "image",
          title: "Background Image",
          options: { hotspot: true },
        },
      ],
    },
    {
      name: "testimonialsSection",
      title: "⭐ Testimonials Section",
      type: "object",
      fields: [
        {
          name: "label",
          type: "string",
          title: "Label",
        },
        {
          name: "heading",
          type: "string",
          title: "Heading",
        },
        {
          name: "featuredTestimonials",
          type: "array",
          of: [{ type: "reference", to: [{ type: "testimonial" }] }],
          validation: (Rule) => Rule.max(6),
        },
      ],
    },
    {
      name: "seo",
      type: "seoMeta",
      title: "🔍 SEO",
    },
  ],
  preview: {
    prepare: () => ({ title: "Home Page" }),
  },
});
