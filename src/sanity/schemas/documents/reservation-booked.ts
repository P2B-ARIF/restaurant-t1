import { defineType } from "sanity";

export default defineType({
  name: "reservation",
  title: "Reservations",
  type: "document",
  fields: [
    { name: "name", type: "string", title: "Customer Name" },
    { name: "email", type: "string", title: "Email" },
    { name: "phone", type: "string", title: "Phone" },
    { name: "date", type: "date", title: "Reservation Date" },
    { name: "time", type: "string", title: "Time Slot" },
    { name: "guests", type: "number", title: "Number of Guests" },
    { name: "occasion", type: "string", title: "Occasion" },
    { name: "requests", type: "text", title: "Special Requests" },
    {
      name: "status",
      type: "string",
      title: "Status",
      options: {
        list: [
          { title: "Pending", value: "pending" },
          { title: "Confirmed", value: "confirmed" },
          { title: "Cancelled", value: "cancelled" },
        ],
      },
      initialValue: "pending",
    },
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "date",
      status: "status",
    },
    prepare(selection) {
      const { title, subtitle, status } = selection;
      return {
        title: `${title} - ${subtitle} - ${status}`,
        subtitle: `Reservation Date: ${new Date(subtitle).toLocaleDateString(
          "en-US",
          {
            month: "long",
            day: "numeric",
            year: "numeric",
          },
        )}`,
      };
    },
  },
});
