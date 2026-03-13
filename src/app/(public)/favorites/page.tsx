import type { Metadata } from 'next'
import { sanityFetch } from '@/sanity/lib/fetch'
import { menuCategoriesQuery, menuItemsQuery } from '@/sanity/lib/queries'
import type { SMenuItem, SMenuCategory } from '@/types/sanity'
import Image from "next/image";
import FavoritesClient from "./_sections/FavoritesClient";

export const metadata: Metadata = {
  title: 'Your Favorites — Verdure Bistro',
  description: 'View and manage your favorite dishes at Verdure Bistro.',
}

export default async function FavoritesPage() {
  const [categories, items] = await Promise.all([
    sanityFetch<SMenuCategory[]>({ query: menuCategoriesQuery, tags: ['menuCategory'] }),
    sanityFetch<SMenuItem[]>({ query: menuItemsQuery, tags: ['menuItem'] }),
  ])

  if (!categories || !items) return null;

  return (
    <div className="bg-restaurant-bg min-h-screen">
      {/* SECTION 1: PAGE HERO */}
      <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/chris-liverani-oCsaxvGCehM-unsplash.jpg"
            alt="Favorites"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/40" />
        </div>

        <div className="relative z-10 text-center px-4 flex flex-col items-center">
            <h1 className="font-display italic text-5xl md:text-6xl lg:text-7xl text-white mt-4 mb-8">
                Your Favorite Dishes
            </h1>
        </div>
      </section>

      <FavoritesClient initialItems={items} categories={categories} />
    </div>
  );
}