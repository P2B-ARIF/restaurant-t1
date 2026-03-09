import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | La Maison",
  description: "Get in touch with La Maison. We'd love to hear from you. Book private events, or reach out to our press department.",
  keywords: ["contact la maison", "restaurant location dhaka", "book private event", "restaurant phone number"],
  openGraph: {
    title: "Contact Us | La Maison",
    description: "Get in touch with La Maison. We'd love to hear from you.",
    images: [{ url: "/images/gallery-2.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
