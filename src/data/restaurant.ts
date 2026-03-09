import { RestaurantInfo } from "../types";

export const restaurantData: RestaurantInfo = {
  name: "La Maison",
  tagline: "Fine Dining Experience",
  description: "Award-winning restaurant in Dhaka offering an exceptional fine dining experience, where every bite tells a story of culinary excellence.",
  phone: "+880 1700-123456",
  address: "123 Gulshan Avenue, Dhaka 1212",
  email: "reservations@lamaison.com",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14602.70031238631!2d90.40794589999999!3d23.7856677!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7a0f70deb73%3A0x30c36498f90fe23!2sGulshan%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1709999999999!5m2!1sen!2sbd",
  heroImage: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2000&auto=format&fit=crop",
  aboutImage: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=1000&auto=format&fit=crop",
  established: "2010",
  stats: [
    { value: "14+", label: "Years of Excellence" },
    { value: "3", label: "Michelin Stars" },
    { value: "50+", label: "Expert Chefs" }
  ],
  features: [
    { icon: "Utensils", title: "Master Chefs", desc: "Our culinary team brings decades of global experience." },
    { icon: "Wine", title: "Wine Cellar", desc: "Over 500 rare wines curated by our sommelier." },
    { icon: "Music", title: "Live Piano", desc: "Enjoy classic melodies every evening." }
  ],
  quote: { text: "Cooking is like painting or writing a song. Just as there are only so many notes or colors, there are only so many flavors—it's how you combine them that sets you apart.", author: "Wolfgang Puck" },
  socialLinks: [
    { platform: "instagram", url: "#" },
    { platform: "facebook", url: "#" },
    { platform: "twitter", url: "#" }
  ],
  businessHours: [
    { day: "Monday", openTime: "18:00", closeTime: "23:00", isClosed: false },
    { day: "Tuesday", openTime: "18:00", closeTime: "23:00", isClosed: false },
    { day: "Wednesday", openTime: "18:00", closeTime: "23:00", isClosed: false },
    { day: "Thursday", openTime: "18:00", closeTime: "23:00", isClosed: false },
    { day: "Friday", openTime: "18:00", closeTime: "00:00", isClosed: false },
    { day: "Saturday", openTime: "18:00", closeTime: "00:00", isClosed: false },
    { day: "Sunday", openTime: "", closeTime: "", isClosed: true }
  ]
};
