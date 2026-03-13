import type { Metadata } from 'next'
import Link from 'next/link'
import { sanityFetch } from '@/sanity/lib/fetch'
import { aboutPageQuery, restaurantInfoQuery, teamMembersQuery } from '@/sanity/lib/queries'
import type { SAboutPageData, SRestaurantInfo, STeamMember } from '@/types/sanity'
import { urlFor } from '@/sanity/lib/image'

import ChefProfile from "./_sections/ChefProfile";
import CTA from "./_sections/CTA";
import Philosophy from "./_sections/Philosophy";
import RestaurantStory from "./_sections/RestaurantStory";
import StatsBanner from "./_sections/StatsBanner";
import TeamSection from "./_sections/TeamSection";
import Timeline from "./_sections/Timeline";
import AboutHero from "./_sections/AboutHero";

import { DUMMY_ABOUT_PAGE, DUMMY_INFO } from '@/constants/dummyData'

export async function generateMetadata(): Promise<Metadata> {
  const data = await sanityFetch<SAboutPageData>({
    query: aboutPageQuery,
    tags: ['aboutPage'],
  })
  return {
    title: data?.seo?.metaTitle ?? DUMMY_ABOUT_PAGE.seo?.metaTitle,
    description: data?.seo?.metaDescription ?? DUMMY_ABOUT_PAGE.seo?.metaDescription,
  }
}

export default async function AboutPage() {
  const [sanityPage, sanityInfo, team] = await Promise.all([
    sanityFetch<SAboutPageData>({ query: aboutPageQuery, tags: ['aboutPage'] }),
    sanityFetch<SRestaurantInfo>({ query: restaurantInfoQuery, tags: ['restaurantInfo'] }),
    sanityFetch<STeamMember[]>({ query: teamMembersQuery, tags: ['teamMember'] }),
  ])

  const page = sanityPage || DUMMY_ABOUT_PAGE;
  const info = sanityInfo || DUMMY_INFO;

  return (
    <div className="bg-restaurant-bg min-h-screen">
      {/* SECTION 1: PAGE HERO */}
      <AboutHero hero={page.hero} />

      {/* SECTION 2: RESTAURANT STORY */}
      <RestaurantStory data={page.storySection} />

      {/* SECTION 3: STATS BANNER */}
      <StatsBanner stats={info.stats} />

      {/* SECTION 4: MEET THE TEAM */}
      <TeamSection members={team || []} />

      {/* SECTION 5: OUR VALUES / PHILOSOPHY */}
      <Philosophy data={page.philosophySection} />

      {/* SECTION 6: CHEF'S PROFILE — FEATURED */}
      <ChefProfile chef={page.featuredChef} />

      {/* SECTION 7: TIMELINE — RESTAURANT HISTORY */}
      <Timeline data={page.timeline} />

      {/* SECTION 8: CTA — Book a Table */}
      <CTA data={page.cta} />
    </div>
  );
}
