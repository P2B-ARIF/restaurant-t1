import { Toaster } from "@/components/ui/sonner";
import { ClientLayout } from "@/components/layout/ClientLayout";
import { sanityFetch } from "@/sanity/lib/fetch";
import { restaurantInfoQuery } from "@/sanity/lib/queries";
import type { SRestaurantInfo } from "@/types/sanity";
import { SanityLive } from "@/sanity/lib/live";
import { draftMode } from "next/headers";
import { DisableDraftMode } from "@/lib/DisableDraftMode";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const info = await sanityFetch<SRestaurantInfo>({
    query: restaurantInfoQuery,
    tags: ["restaurantInfo"],
  });

  if (!info) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-gold p-8 text-center">
        <div>
          <h1 className="font-display text-2xl mb-4">
            Verdure Bistro: Database Connection
          </h1>
          <p className="font-body text-sm text-restaurant-muted">
            The layout is currently empty because no restaurant information was
            found in Sanity.
            <br />
            Please run the seed script to populate the database.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <SanityLive />
      <ClientLayout info={info}>{children}</ClientLayout>
      <Toaster />
      {(await draftMode()).isEnabled && (
        <>
          <DisableDraftMode />
          <VisualEditing />
        </>
      )}
    </>
  );
}
