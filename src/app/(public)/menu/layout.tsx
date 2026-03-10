import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Menu | La Maison",
  description: "Explore our seasonal fine dining menu. Crafted with passion, served with pride.",
  keywords: ["fine dining menu", "la maison menu", "gourmet dishes dhaka", "seasonal menu"],
  openGraph: {
    title: "Our Menu | La Maison",
    description: "Explore our seasonal fine dining menu. Crafted with passion, served with pride.",
    images: [{ url: "/images/food-1.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
