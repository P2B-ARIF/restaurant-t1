import type { StructureResolver } from "sanity/structure";

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Verdure Bistro")
    .items([
      // Restaurant Info Singleton
      S.listItem()
        .title("Restaurant Info")
        .id("restaurantInfo")
        .child(
          S.document()
            .schemaType("restaurantInfo")
            .documentId("restaurantInfo"),
        ),
      S.divider(),
      // Pages Singleton Group
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Pages")
            .items([
              S.listItem()
                .title("Home Page")
                .id("homePage")
                .child(
                  S.document().schemaType("homePage").documentId("homePage"),
                ),
              S.listItem()
                .title("About Page")
                .id("aboutPage")
                .child(
                  S.document().schemaType("aboutPage").documentId("aboutPage"),
                ),
              S.listItem()
                .title("Menu Page")
                .id("menuPage")
                .child(
                  S.document().schemaType("menuPage").documentId("menuPage"),
                ),
              S.listItem()
                .title("Reservation Page")
                .id("reservationPage")
                .child(
                  S.document()
                    .schemaType("reservationPage")
                    .documentId("reservationPage"),
                ),
              S.listItem()
                .title("Contact Page")
                .id("contactPage")
                .child(
                  S.document()
                    .schemaType("contactPage")
                    .documentId("contactPage"),
                ),
              S.listItem()
                .title("Gallery Page")
                .id("galleryPage")
                .child(
                  S.document()
                    .schemaType("galleryPage")
                    .documentId("galleryPage"),
                ),
              // S.listItem()
              //   .title('Team Page')
              //   .id('teamPage')
              //   .child(S.document().schemaType('teamPage').documentId('teamPage')),
            ]),
        ),
      S.divider(),
      // Menu Items
      S.documentTypeListItem("menuItem").title("Menu Items"),
      S.documentTypeListItem("menuCategory").title("Menu Categories"),
      S.divider(),
      // Media & Socials
      S.documentTypeListItem("galleryImage").title("Gallery Images"),
      S.documentTypeListItem("teamMember").title("Team Members"),
      S.documentTypeListItem("testimonial").title("Testimonials"),
      S.divider(),
      // Filter out types that should not be visible as independent lists
      ...S.documentTypeListItems().filter(
        (item) =>
          item.getId() &&
          ![
            "restaurantInfo",
            "homePage",
            "aboutPage",
            "menuPage",
            "reservationPage",
            "contactPage",
            "galleryPage",
            "teamPage",
            "menuItem",
            "menuCategory",
            "galleryImage",
            "teamMember",
            "testimonial",
          ].includes(item.getId()!),
      ),
    ]);
