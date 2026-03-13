import type { Metadata } from 'next'
import { sanityFetch } from "@/sanity/lib/live";
import { galleryPageQuery, galleryImagesQuery } from '@/sanity/lib/queries'
import type { SGalleryPageData, SGalleryImage } from '@/types/sanity'
import { urlFor } from '@/sanity/lib/image'

import GallerySection from "@/components/sections/GallerySection";
import GalleryHero from "./_sections/GalleryHero";

import { DUMMY_GALLERY_PAGE } from '@/constants/dummyData'

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await sanityFetch({
    query: galleryPageQuery,
  })
  return {
    title: data?.seo?.metaTitle ?? DUMMY_GALLERY_PAGE.seo?.metaTitle,
    description: data?.seo?.metaDescription ?? DUMMY_GALLERY_PAGE.seo?.metaDescription,
  }
}

export default async function GalleryPage() {
  const [{ data: sanityPage }, { data: images }] = await Promise.all([
    sanityFetch({ query: galleryPageQuery }),
    sanityFetch({ query: galleryImagesQuery }),
  ])

  const page = sanityPage || DUMMY_GALLERY_PAGE;

  return (
    <div className="bg-restaurant-bg min-h-screen">
      {/* SECTION 1: HERO */}
      <GalleryHero hero={page.hero} />

      {/* SECTION 2: GALLERY GRID */}
      <GallerySection images={images} instagram={page.instagramSection} />
    </div>
  );
}
