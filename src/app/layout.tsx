import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./(public)/globals.css";
import { SanityLive } from "@/sanity/lib/live";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
});

export const metadata: Metadata = {
  title: "Verdure Bistro | Fine Dining Restaurant in Dhaka",
  description:
    "Experience award-winning fine dining at Verdure Bistro, Dhaka's premier restaurant. Seasonal menus, private dining, and unforgettable evenings.",
  keywords: [
    "restaurant dhaka",
    "fine dining dhaka",
    "verdure bistro",
    "luxury restaurant",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} dark`}>
      <body className="antialiased">
        <>
          <SanityLive />
          {children}
        </>
      </body>
    </html>
  );
}
