import type { Metadata } from 'next'
import { sanityFetch } from '@/sanity/lib/fetch'
import { contactPageQuery, restaurantInfoQuery } from '@/sanity/lib/queries'
import type { SContactPageData, SRestaurantInfo } from '@/types/sanity'
import { urlFor } from '@/sanity/lib/image'

import ContactForm from "./_sections/ContactForm";
import ContactInfo from "./_sections/ContactInfo";
import Departments from "./_sections/Departments";
import Map from "./_sections/Map";
import ContactHero from "./_sections/ContactHero";

import { DUMMY_CONTACT_PAGE, DUMMY_INFO } from '@/constants/dummyData'

export async function generateMetadata(): Promise<Metadata> {
  const data = await sanityFetch<SContactPageData>({
    query: contactPageQuery,
    tags: ['contactPage'],
  })
  return {
    title: data?.seo?.metaTitle ?? DUMMY_CONTACT_PAGE.seo?.metaTitle,
    description: data?.seo?.metaDescription ?? DUMMY_CONTACT_PAGE.seo?.metaDescription,
  }
}

export default async function ContactPage() {
  const [sanityPage, sanityInfo] = await Promise.all([
    sanityFetch<SContactPageData>({ query: contactPageQuery, tags: ['contactPage'] }),
    sanityFetch<SRestaurantInfo>({ query: restaurantInfoQuery, tags: ['restaurantInfo'] }),
  ])

  const page = sanityPage || DUMMY_CONTACT_PAGE;
  const info = sanityInfo || DUMMY_INFO;

  return (
    <div className="bg-restaurant-bg min-h-screen">
      {/* SECTION 1: HERO */}
      <ContactHero hero={page.hero} />

      {/* SECTION 2: CONTACT FORM + INFO */}
      <section className="py-[100px] relative z-20 -mt-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-[55%_45%] gap-8 items-start">
            {/* LEFT: FORM */}
            <ContactForm />

            {/* RIGHT: INFO CARDS */}
            <ContactInfo info={info} />
          </div>
        </div>
      </section>

      {/* SECTION 3: MAP */}
      <Map info={info} />

      {/* SECTION 4: DEPARTMENTS CARDS */}
      <Departments page={page} />
    </div>
  );
}
