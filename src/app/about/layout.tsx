import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | La Maison",
  description: "Our Story, Our Passion, Our People. Learn about the rich history and philosophy behind La Maison.",
  keywords: ["about la maison", "restaurant history", "executive chef dhaka", "fine dining philosophy"],
  openGraph: {
    title: "About Us | La Maison",
    description: "Our Story, Our Passion, Our People. Learn about the rich history and philosophy behind La Maison.",
    images: [{ url: "/images/team-1.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
