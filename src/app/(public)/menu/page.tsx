import type { Metadata } from 'next'
import { sanityFetch } from '@/sanity/lib/fetch'
import { menuPageQuery, menuCategoriesQuery, menuItemsQuery, restaurantInfoQuery } from '@/sanity/lib/queries'
import type { SMenuPageData, SMenuCategory, SMenuItem, SRestaurantInfo } from '@/types/sanity'
import { urlFor } from '@/sanity/lib/image'

import MenuSection from "@/components/sections/MenuSection";
import MenuHero from "./_sections/MenuHero";

export async function generateMetadata(): Promise<Metadata> {
  const data = await sanityFetch<SMenuPageData>({
    query: menuPageQuery,
    tags: ['menuPage'],
  })
  return {
    title: data?.seo?.metaTitle ?? 'Menu — Verdure Bistro',
    description: data?.seo?.metaDescription ?? 'Explore our seasonal culinary offerings.',
    openGraph: {
      images: data?.hero?.backgroundImage 
        ? [{ url: urlFor(data.hero.backgroundImage).width(1200).height(630).url() }]
        : [],
    },
  }
}

export default async function MenuPage() {
  const [page, categories, items, info] = await Promise.all([
    sanityFetch<SMenuPageData>({ query: menuPageQuery, tags: ['menuPage'] }),
    sanityFetch<SMenuCategory[]>({ query: menuCategoriesQuery, tags: ['menuCategory'] }),
    sanityFetch<SMenuItem[]>({ query: menuItemsQuery, tags: ['menuItem'] }),
    sanityFetch<SRestaurantInfo>({ query: restaurantInfoQuery, tags: ['restaurantInfo'] }),
  ])

  if (!page || !categories || !items || !info) return null;

  return (
    <div className="bg-restaurant-bg min-h-screen">
      {/* SECTION 1: PAGE HERO */}
      <MenuHero hero={page.hero} seasonalBadge={page.seasonalBadge} />

      {/* SECTION 2: MENU CORE */}
      <MenuSection 
        categories={categories} 
        items={items} 
        info={info}
        chefSpecial={page.chefSpecial}
        dietaryGuide={page.dietaryGuide}
        seasonNote={page.seasonNote}
      />
    </div>
  );
}
