import type { Metadata } from 'next'
import { sanityFetch } from '@/sanity/lib/fetch'
import { reservationPageQuery, restaurantInfoQuery } from '@/sanity/lib/queries'
import type { SReservationPageData, SRestaurantInfo } from '@/types/sanity'
import { urlFor } from '@/sanity/lib/image'

import ReservationForm from "./_sections/ReservationForm";
import ReservationInfo from "./_sections/ReservationInfo";
import ReservationHero from "./_sections/ReservationHero";

import { DUMMY_RESERVATION_PAGE, DUMMY_INFO } from '@/constants/dummyData'

export async function generateMetadata(): Promise<Metadata> {
  const data = await sanityFetch<SReservationPageData>({
    query: reservationPageQuery,
    tags: ['reservationPage'],
  })
  return {
    title: data?.seo?.metaTitle ?? DUMMY_RESERVATION_PAGE.seo?.metaTitle,
    description: data?.seo?.metaDescription ?? DUMMY_RESERVATION_PAGE.seo?.metaDescription,
  }
}

export default async function ReservationPage() {
  const [sanityPage, sanityInfo] = await Promise.all([
    sanityFetch<SReservationPageData>({ query: reservationPageQuery, tags: ['reservationPage'] }),
    sanityFetch<SRestaurantInfo>({ query: restaurantInfoQuery, tags: ['restaurantInfo'] }),
  ])

  const page = sanityPage || DUMMY_RESERVATION_PAGE;
  const info = sanityInfo || DUMMY_INFO;

  return (
    <div className="bg-restaurant-bg min-h-screen">
      {/* SECTION 1: HERO */}
      <ReservationHero hero={page.hero} />

      {/* SECTION 2: RESERVATION FORM + INFO */}
      <section className="py-[100px]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-[60%_1fr] gap-16">
            {/* LEFT: MULTI-STEP FORM */}
            <ReservationForm info={info} />

            {/* RIGHT: INFO */}
            <ReservationInfo pageData={page} info={info} />
          </div>
        </div>
      </section>
    </div>
  );
}
