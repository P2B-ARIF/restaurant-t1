import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | La Maison",
  description: "Discover the ambiance, culinary creations, and the team behind La Maison's exquisite dining experience.",
  keywords: ["restaurant gallery", "food photography", "la maison interior", "fine dining photos"],
  openGraph: {
    title: "Gallery | La Maison",
    description: "Discover the ambiance, culinary creations, and the team behind La Maison's exquisite dining experience.",
    images: [{ url: "/images/gallery-1.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
