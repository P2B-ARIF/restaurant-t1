import { defineType } from "sanity";

export default defineType({
  name: "contact",
  title: "Contact Messages",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Full Name",
      type: "string",
    },
    {
      name: "email",
      title: "Email Address",
      type: "string",
    },
    {
      name: "subject",
      title: "Subject",
      type: "string",
    },
    {
      name: "message",
      title: "Message",
      type: "text",
    },
    {
      name: "createdAt",
      title: "Created At",
      type: "datetime",
      initialValue: new Date().toISOString(),
    },
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "email",
      date: "createdAt",
    },
    prepare(selection) {
      const { title, subtitle, date } = selection;
      return {
        title: `${title} - ${subtitle}`,
        subtitle: new Date(date).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        }),
      };
    },
  },
});
