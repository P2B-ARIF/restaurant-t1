export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "starter" | "main" | "dessert" | "drink";
  image: string;
  tags: ("veg" | "spicy" | "popular" | "chefs-special" | "new")[];
  available: boolean;
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  category: "food" | "ambiance" | "team";
  span?: "normal" | "wide" | "tall";
}

export interface BusinessHour {
  day: string;
  openTime: string;
  closeTime: string;
  isClosed: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  review: string;
  date: string;
  source: "google" | "tripadvisor" | "direct";
}

export interface RestaurantInfo {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  address: string;
  email: string;
  mapEmbedUrl: string;
  heroImage: string;
  aboutImage: string;
  established: string;
  stats: { value: string; label: string }[];
  features: { icon: string; title: string; desc: string }[];
  quote: { text: string; author: string };
  socialLinks: { platform: string; url: string }[];
  businessHours: BusinessHour[];
}

export interface ReservationForm {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion?: string;
  requests?: string;
}
