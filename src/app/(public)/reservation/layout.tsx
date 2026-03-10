import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reservations | La Maison",
  description: "Secure your table at La Maison. Experience an unforgettable evening of fine dining and exceptional service.",
  keywords: ["book table dhaka", "restaurant reservation", "la maison booking", "fine dining reservation"],
  openGraph: {
    title: "Reservations | La Maison",
    description: "Secure your table at La Maison. Experience an unforgettable evening of fine dining and exceptional service.",
    images: [{ url: "/images/interior-1.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

export default function ReservationLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
