import restaurantInfo from "./documents/restaurantInfo";
import homePage from "./documents/homePage";
import aboutPage from "./documents/aboutPage";
import menuPage from "./documents/menuPage";
import reservationPage from "./documents/reservationPage";
import contactPage from "./documents/contactPage";
import galleryPage from "./documents/galleryPage";
// import teamPage from "./documents/teamPage";
import menuItem from "./documents/menuItem";
import menuCategory from "./documents/menuCategory";
import galleryImage from "./documents/galleryImage";
import teamMember from "./documents/teamMember";
import testimonial from "./documents/testimonial";
import businessHour from "./objects/businessHour";
import socialLink from "./objects/socialLink";
import heroSection from "./objects/heroSection";
import seoMeta from "./objects/seoMeta";
import ctaSection from "./objects/ctaSection";
import stat from "./objects/stat";
import featureItem from "./objects/featureItem";
import timelineItem from "./objects/timelineItem";
import faqItem from "./objects/faqItem";
import contact from "./documents/contact";
import reservation from "./documents/reservation-booked";

export const schemaTypes = [
  // Singletons
  restaurantInfo,
  homePage,
  aboutPage,
  menuPage,
  reservationPage,
  contactPage,
  galleryPage,
  // teamPage,
  // Collections
  menuItem,
  menuCategory,
  galleryImage,
  teamMember,
  testimonial,
  contact,
  reservation,
  // Objects
  businessHour,
  socialLink,
  heroSection,
  seoMeta,
  ctaSection,
  stat,
  featureItem,
  timelineItem,
  faqItem,
];

export const schema = {
  types: schemaTypes,
};
