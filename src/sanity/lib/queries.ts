import { groq } from "next-sanity";

const img = `asset->{ _id, url }, alt, hotspot { x, y }`;

export const restaurantInfoQuery = groq`
  *[_type == "restaurantInfo"][0] {
    name, tagline, description, phone, email, address,
    mapEmbedUrl, established, dresscode, cancellationPolicy,
    largeGroupNote, availableTimeSlots, closedDays,
    logo            { ${img} },
    businessHours[] { day, openTime, closeTime, isClosed },
    socialLinks[]   { platform, url, handle },
    stats[]         { value, label },
    features[]      { number, title, description },
    chefQuote {
      quoteText, author, role,
      chefImage       { ${img} },
      backgroundImage { ${img} }
    }
  }
`;

export const menuCategoriesQuery = groq`
  *[_type == "menuCategory" && isActive == true] | order(order asc) {
    _id, name, "slug": slug.current, emoji, description, order
  }
`;

export const menuItemsQuery = groq`
  *[_type == "menuItem" && available == true] | order(order asc) {
    _id, name, "slug": slug.current,
    description, price, prepTime, tags, ingredients, available, featured,
    category->{ _id, name, "slug": slug.current, emoji },
    image { ${img} }
  }
`;

export const galleryImagesQuery = groq`
  *[_type == "galleryImage"] | order(order asc) {
    _id, title, category, orientation, featured,
    image { ${img} }
  }
`;

export const teamMembersQuery = groq`
  *[_type == "teamMember"] | order(order asc) {
    _id, name, role, bio, funFact,
    image       { ${img} },
    socialLinks[] { platform, url, handle },
    quote
  }
`;

export const featuredTestimonialsQuery = groq`
  *[_type == "testimonial" && featured == true] | order(_createdAt desc) [0...6] {
    _id, name, review, rating, source, date
  }
`;

export const homePageQuery = groq`
  *[_type == "homePage"][0] {
    hero {
      headingLine1, headingLine2, headingAccentLine, subtext,
      backgroundImage { ${img} },
      primaryBtnText, primaryBtnLink,
      secondaryBtnText, secondaryBtnLink
    },
    marqueeItems,
    aboutSnippet {
      label, heading, paragraph1, paragraph2, btnText,
      image { ${img} }, stats[] { value, label }
    },
    featuredMenuSection {
      label, heading, subtext,
      featuredItems[]->{ _id, name, description, price, prepTime, tags, ingredients,
        category->{ name, emoji }, image { ${img} } }
    },
    galleryPreviewSection {
      label, heading,
      featuredImages[]->{ _id, title, category, orientation, image { ${img} } }
    },
    reservationCta {
      heading, subtext, tableAvailText,
      backgroundImage { ${img} }
    },
    testimonialsSection {
      label, heading,
      featuredTestimonials[]->{ _id, name, review, rating, source, date }
    },
    seo { metaTitle, metaDescription, ogImage { ${img} } }
  }
`;

export const aboutPageQuery = groq`
  *[_type == "aboutPage"][0] {
    hero { headingLine1, headingLine2, headingAccentLine, subtext, backgroundImage { ${img} } },
    storySection {
      label, heading, paragraph1, paragraph2, paragraph3, highlightQuote,
      images[] { ${img} }
    },
    philosophySection { label, heading, values[] { number, title, description } },
    timeline          { label, heading, items[] { year, title, description } },
    featuredChef->    { name, role, bio, image { ${img} }, socialLinks[] { platform, url, handle }, quote },
    cta {
      heading, subtext, buttonText, buttonLink,
      backgroundImage { ${img} }
    },
    seo { metaTitle, metaDescription }
  }
`;

export const menuPageQuery = groq`
  *[_type == "menuPage"][0] {
    hero { headingLine1, headingLine2, headingAccentLine, subtext, backgroundImage { ${img} } },
    seasonalBadge,
    chefSpecial->{ name, description, price, tags, ingredients, prepTime,
      category->{ name, emoji }, image { ${img} } },
    dietaryGuide { heading, subtext },
    seasonNote   { heading, text, btnText, btnLink },
    seo { metaTitle, metaDescription }
  }
`;

export const reservationPageQuery = groq`
  *[_type == "reservationPage"][0] {
    hero { headingLine1, headingLine2, headingAccentLine, subtext, backgroundImage { ${img} } },
    privateDining {
      heading, description, features, btnText, btnLink,
      image { ${img} }
    },
    faq[] { question, answer },
    seo { metaTitle, metaDescription }
  }
`;

export const contactPageQuery = groq`
  *[_type == "contactPage"][0] {
    hero { headingLine1, headingLine2, headingAccentLine, subtext, backgroundImage { ${img} } },
    formSection { heading, subtext },
    departments[] { icon, title, description, contactValue, type },
    faq[] { question, answer },
    seo { metaTitle, metaDescription }
  }
`;

export const galleryPageQuery = groq`
  *[_type == "galleryPage"][0] {
    hero { headingLine1, headingLine2, headingAccentLine, subtext, backgroundImage { ${img} } },
    instagramSection { heading, instagramHandle, ctaText, hashtag },
    seo { metaTitle, metaDescription }
  }
`;

export const teamPageQuery = groq`
  *[_type == "teamPage"][0] {
    hero { headingLine1, headingLine2, headingAccentLine, subtext, backgroundImage { ${img} } },
    cultureSection { label, heading, subtext, features[] { number, title, description } },
    joinCta        { heading, description, btnText, btnLink },
    seo { metaTitle, metaDescription }
  }
`;
