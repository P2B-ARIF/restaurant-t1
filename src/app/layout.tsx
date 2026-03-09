import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";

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
  title: "La Maison | Fine Dining Restaurant in Dhaka",
  description: "Experience award-winning fine dining at La Maison, Dhaka's premier restaurant. Seasonal menus, private dining, and unforgettable evenings.",
  keywords: ["restaurant dhaka", "fine dining dhaka", "la maison", "luxury restaurant"],
  openGraph: {
    title: "La Maison | Fine Dining",
    description: "Experience award-winning fine dining at La Maison, Dhaka's premier restaurant. Seasonal menus, private dining, and unforgettable evenings.",
    images: [{ url: "/images/hero.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

import { ClientLayout } from "@/components/layout/ClientLayout";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} dark`}>
      <body className="flex flex-col min-h-screen">
        <ClientLayout>{children}</ClientLayout>
        <Toaster />
      </body>
    </html>
  );
}
