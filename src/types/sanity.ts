// ── Primitives ─────────────────────────────────────────────
export interface SanityImage {
  asset: { _id: string; url: string };
  alt?: string;
  hotspot?: { x: number; y: number };
}

// ── Shared objects ─────────────────────────────────────────
export interface SBusinessHour {
  day: string;
  openTime: string;
  closeTime: string;
  isClosed: boolean;
}
export interface SSocialLink {
  platform: string;
  url: string;
  handle: string;
}
export interface SStat {
  value: string;
  label: string;
}
export interface SFeatureItem {
  number?: string;
  title: string;
  description: string;
}
export interface STimelineItem {
  year: string;
  title: string;
  description: string;
}
export interface SFaqItem {
  question: string;
  answer: string;
}

export interface SHeroData {
  headingLine1: string;
  headingLine2?: string;
  headingAccentLine?: string;
  subtext?: string;
  backgroundImage: SanityImage;
  primaryBtnText?: string;
  primaryBtnLink?: string;
  secondaryBtnText?: string;
  secondaryBtnLink?: string;
}

export interface SSeoMeta {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: SanityImage;
}

// ── Restaurant Info ────────────────────────────────────────
export interface SRestaurantInfo {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  mapEmbedUrl: string;
  established: string;
  dresscode: string;
  cancellationPolicy: string;
  largeGroupNote: string;
  availableTimeSlots: string[];
  closedDays: string[];
  logo: SanityImage;
  businessHours: SBusinessHour[];
  socialLinks: SSocialLink[];
  stats: SStat[];
  features: SFeatureItem[];
  chefQuote: {
    quoteText: string;
    author: string;
    role: string;
    chefImage: SanityImage;
    backgroundImage: SanityImage;
  };
}

// ── Menu ──────────────────────────────────────────────────
export interface SMenuCategory {
  _id: string;
  name: string;
  slug: string;
  emoji: string;
  description: string;
  order: number;
}
export interface SMenuItem {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  prepTime?: string;
  tags: string[];
  ingredients?: string[];
  available: boolean;
  featured: boolean;
  category: { _id: string; name: string; slug: string; emoji: string };
  image: SanityImage;
}

// ── Gallery ───────────────────────────────────────────────
export interface SGalleryImage {
  _id: string;
  title: string;
  category: "food" | "space" | "people" | "events";
  orientation: "normal" | "landscape" | "portrait";
  featured: boolean;
  image: SanityImage;
}

// ── Team ─────────────────────────────────────────────────
export interface STeamMember {
  _id: string;
  name: string;
  role: string;
  bio: string;
  funFact?: string;
  image: SanityImage;
  socialLinks?: SSocialLink[];
  quote?: string;
}

// ── Testimonial ───────────────────────────────────────────
export interface STestimonial {
  _id: string;
  name: string;
  review: string;
  rating: number;
  source: string;
  date: string;
}

// ── Page Data Types ───────────────────────────────────────
export interface SHomePageData {
  hero: SHeroData;
  marqueeItems: string[];
  aboutSnippet: {
    label: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    btnText: string;
    image: SanityImage;
    stats: { value: string; label: string }[];
  };
  featuredMenuSection: {
    label: string;
    heading: string;
    subtext: string;
    featuredItems: SMenuItem[];
  };
  galleryPreviewSection: {
    label: string;
    heading: string;
    featuredImages: SGalleryImage[];
  };
  reservationCta: {
    heading: string;
    subtext: string;
    tableAvailText: string;
    backgroundImage: SanityImage;
  };
  testimonialsSection: {
    label: string;
    heading: string;
    featuredTestimonials: STestimonial[];
  };
  seo: SSeoMeta;
}

export interface SAboutPageData {
  hero: SHeroData;
  storySection: {
    label: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
    highlightQuote: string;
    images: SanityImage[];
  };
  philosophySection: { label: string; heading: string; values: SFeatureItem[] };
  timeline: { label: string; heading: string; items: STimelineItem[] };
  featuredChef: Pick<
    STeamMember,
    "name" | "role" | "bio" | "image" | "quote" | "socialLinks"
  >;
  cta: {
    heading: string;
    subtext: string;
    buttonText: string;
    buttonLink: string;
    backgroundImage: SanityImage;
  };
  seo: SSeoMeta;
}

export interface SMenuPageData {
  hero: SHeroData;
  seasonalBadge: string;
  chefSpecial: SMenuItem;
  dietaryGuide: { heading: string; subtext: string };
  seasonNote: {
    heading: string;
    text: string;
    btnText: string;
    btnLink: string;
  };
  seo: SSeoMeta;
}

export interface SReservationPageData {
  hero: SHeroData;
  privateDining: {
    heading: string;
    description: string;
    features: string[];
    btnText: string;
    btnLink: string;
    image: SanityImage;
  };
  faq: SFaqItem[];
  seo: SSeoMeta;
}

export interface SContactPageData {
  hero: SHeroData;
  formSection: { heading: string; subtext: string };
  departments: {
    icon: string;
    title: string;
    description: string;
    contactValue: string;
    type: string;
  }[];
  faq: SFaqItem[];
  seo: SSeoMeta;
}

export interface SGalleryPageData {
  hero: SHeroData;
  instagramSection: {
    heading: string;
    instagramHandle: string;
    ctaText: string;
    hashtag: string;
  };
  seo: SSeoMeta;
}

export interface STeamPageData {
  hero: SHeroData;
  cultureSection: {
    label: string;
    heading: string;
    subtext: string;
    features: SFeatureItem[];
  };
  joinCta: {
    heading: string;
    description: string;
    btnText: string;
    btnLink: string;
  };
  seo: SSeoMeta;
}
