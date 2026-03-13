import {
  SHomePageData,
  SAboutPageData,
  SRestaurantInfo,
  SGalleryPageData,
  SReservationPageData,
  SContactPageData,
} from "@/types/sanity";

export const DUMMY_INFO: SRestaurantInfo = {
  name: "Verdure Bistro",
  tagline: "Contemporary French-Bengali Fusion",
  description:
    "A sanctuary of fine dining where seasonal ingredients meet timeless techniques.",
  phone: "+880 1234 567890",
  email: "hello@verdure.com",
  address: "House 12, Road 4, Gulshan 2, Dhaka",
  mapEmbedUrl: "",
  established: "2023",
  dresscode: "Smart Casual / Formal",
  cancellationPolicy: "Please cancel at least 24 hours in advance.",
  largeGroupNote: "For groups of 8+, please contact our events team.",
  availableTimeSlots: ["12:00", "13:30", "19:00", "20:30"],
  closedDays: ["Monday"],
  logo: { asset: { _id: "", url: "" } },
  businessHours: [
    {
      day: "Tue - Fri",
      openTime: "12:00",
      closeTime: "22:00",
      isClosed: false,
    },
    {
      day: "Sat - Sun",
      openTime: "10:00",
      closeTime: "23:00",
      isClosed: false,
    },
  ],
  socialLinks: [
    {
      platform: "Instagram",
      url: "https://instagram.com/verdure.dhaka",
      handle: "verdure.dhaka",
    },
    {
      platform: "Facebook",
      url: "https://facebook.com/verdure.dhaka",
      handle: "verdure.dhaka",
    },
  ],
  stats: [
    { value: "12k", label: "Happy Guests" },
    { value: "15", label: "Signature Dishes" },
    { value: "4.9", label: "Average Rating" },
  ],
  features: [
    {
      title: "Seasonal Ingredients",
      description: "Sourced daily from local organic farms.",
    },
    {
      title: "Chef's Table",
      description: "An intimate 6-course dining experience.",
    },
  ],
  chefQuote: {
    quoteText: "Cooking is an act of love, a gift of the soul to others.",
    author: "Karim Rashid",
    role: "Executive Chef",
    chefImage: { asset: { _id: "", url: "" } },
    backgroundImage: { asset: { _id: "", url: "" } },
  },
};

export const DUMMY_HOME_PAGE: SHomePageData = {
  hero: {
    headingLine1: "Verdure",
    headingLine2: "Bistro",
    headingAccentLine: "Modern Dining",
    subtext: "Experience the art of seasonal gastronomy in the heart of Dhaka.",
    backgroundImage: { asset: { _id: "", url: "" } },
    primaryBtnText: "View Menu",
    primaryBtnLink: "/menu",
    secondaryBtnText: "Book Table",
    secondaryBtnLink: "/reservation",
  },
  marqueeItems: [
    "Seasonal Ingredients",
    "Artisan Techniques",
    "Local Flavors",
    "Contemporary Fusion",
  ],
  aboutSnippet: {
    label: "Our Story",
    heading: "Crafting Memories Since 2023",
    paragraph1:
      "Verdure was born from a passion for bridging the gap between traditional Bengali heritage and modern French culinary techniques.",
    paragraph2:
      "Every plate tells a story of the seasons, our soil, and the hands that nurture them.",
    btnText: "Learn More",
    image: { asset: { _id: "", url: "" } },
    stats: [],
  },
  featuredMenuSection: {
    label: "On the Menu",
    heading: "Chef's Selection",
    subtext: "Discover this month's most beloved creations.",
    featuredItems: [],
  },
  galleryPreviewSection: {
    label: "Atmosphere",
    heading: "A Glimpse of Verdure",
    featuredImages: [],
  },
  reservationCta: {
    heading: "Reserve Your Table",
    subtext: "Join us for an unforgettable culinary journey.",
    tableAvailText: "Limited tables available for the weekend",
    backgroundImage: { asset: { _id: "", url: "" } },
  },
  testimonialsSection: {
    label: "Reviews",
    heading: "Voices of Our Guests",
    featuredTestimonials: [],
  },
  seo: {
    metaTitle: "Verdure — Contemporary Bistro Dhaka",
    metaDescription:
      "Experience the art of seasonal gastronomy in the heart of Dhaka.",
  },
};

export const DUMMY_ABOUT_PAGE: SAboutPageData = {
  hero: {
    headingLine1: "The Heart of",
    headingLine2: "Verdure",
    headingAccentLine: "Our Story",
    backgroundImage: { asset: { _id: "", url: "" } },
  },
  storySection: {
    label: "History",
    heading: "Where Heritage Meets Innovation",
    paragraph1:
      "Our journey began with a simple idea: that fine dining should be an honest reflection of its environment.",
    paragraph2:
      "In 2023, we opened our doors in Gulshan, bringing a new perspective to contemporary cuisine.",
    paragraph3:
      "Today, we continue to push boundaries while staying true to our local roots.",
    highlightQuote: "Authenticity is the soul of our kitchen.",
    images: [],
  },
  philosophySection: {
    label: "Philosophy",
    heading: "Values That Drive Us",
    values: [
      { title: "Seasonality", description: "We follow the rhythm of nature." },
      { title: "Integrity", description: "Honesty in every ingredient." },
    ],
  },
  timeline: {
    label: "Timeline",
    heading: "Key Milestones",
    items: [
      {
        year: "2023",
        title: "Grand Opening",
        description: "Verdure Bistro opens its doors.",
      },
      {
        year: "2024",
        title: "Best New Restaurant",
        description: "Awarded by Dhaka Dining Guide.",
      },
    ],
  },
  featuredChef: {
    name: "Karim Rashid",
    role: "Executive Chef",
    bio: "Chef Karim brings over 15 years of experience from Michelin-starred kitchens in Paris to Gulshan.",
    image: { asset: { _id: "", url: "" } },
  },
  cta: {
    heading: "Join Us",
    subtext: "Ready to experience contemporary fusion?",
    buttonText: "Book Now",
    buttonLink: "/reservation",
    backgroundImage: { asset: { _id: "", url: "" } },
  },
  seo: {
    metaTitle: "About Us — Verdure Bistro",
    metaDescription: "Discover the story behind Verdure Bistro.",
  },
};

export const DUMMY_GALLERY_PAGE: SGalleryPageData = {
  hero: {
    headingLine1: "Visual",
    headingLine2: "Gallery",
    headingAccentLine: "Moments",
    backgroundImage: { asset: { _id: "", url: "" } },
  },
  instagramSection: {
    heading: "Follow Our Story",
    instagramHandle: "@verdure.dhaka",
    ctaText: "Follow on Instagram",
    hashtag: "#VerdureBistro",
  },
  seo: {
    metaTitle: "Gallery — Verdure Bistro",
    metaDescription: "Visual stories from our kitchen.",
  },
};

export const DUMMY_RESERVATION_PAGE: SReservationPageData = {
  hero: {
    headingLine1: "Book Your",
    headingLine2: "Table",
    headingAccentLine: "Join Us",
    backgroundImage: { asset: { _id: "", url: "" } },
  },
  privateDining: {
    heading: "Private Dining",
    description:
      "Experience exclusivity in our private chambers for up to 12 guests.",
    features: ["Bespoke Menu", "Dedicated Staff", "Intimate Setting"],
    btnText: "Inquire Now",
    btnLink: "/contact",
    image: { asset: { _id: "", url: "" } },
  },
  faq: [
    {
      question: "What is your dress code?",
      answer: "We recommend smart casual or formal attire.",
    },
  ],
  seo: {
    metaTitle: "Reservations — Verdure Bistro",
    metaDescription: "Secure your table at Verdure Bistro.",
  },
};

export const DUMMY_CONTACT_PAGE: SContactPageData = {
  hero: {
    headingLine1: "Get in",
    headingLine2: "Touch",
    headingAccentLine: "Contact",
    backgroundImage: { asset: { _id: "", url: "" } },
  },
  formSection: {
    heading: "Direct Message",
    subtext: "We aim to respond to all inquiries within 24 hours.",
  },
  departments: [
    {
      icon: "🍴",
      title: "Dining Room",
      description: "Reservations & seating.",
      contactValue: "dining@verdure.com",
      type: "email",
    },
    {
      icon: "🍸",
      title: "Events",
      description: "Private functions.",
      contactValue: "+880 1234 567890",
      type: "phone",
    },
  ],
  faq: [
    {
      question: "Where are you located?",
      answer: "We are in the heart of Gulshan 2, Dhaka.",
    },
  ],
  seo: {
    metaTitle: "Contact — Verdure Bistro",
    metaDescription: "Get in touch with Verdure Bistro.",
  },
};
