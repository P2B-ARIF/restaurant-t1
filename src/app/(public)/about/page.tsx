"use client";

import HeroSection from "@/components/sections/HeroSection";
import ChefProfile from "./_sections/ChefProfile";
import CTA from "./_sections/CTA";
import Philosophy from "./_sections/Philosophy";
import RestaurantStory from "./_sections/RestaurantStory";
import StatsBanner from "./_sections/StatsBanner";
import TeamSection from "./_sections/TeamSection";
import Timeline from "./_sections/Timeline";

export default function AboutPage() {
  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">
      {/* SECTION 1: PAGE HERO */}
      <HeroSection
        title="About Us"
        subtitle="Our Story, Our Passion, Our People"
        backgroundImage="/images/jay-wennington-N_Y88TWmGwA-unsplash.jpg"
        breadcrumb="About"
      />


      {/* SECTION 2: RESTAURANT STORY */}
      <RestaurantStory />

      {/* SECTION 3: STATS BANNER */}
      <StatsBanner />

      {/* SECTION 4: MEET THE TEAM */}
      <TeamSection />

      {/* SECTION 5: OUR VALUES / PHILOSOPHY */}
      <Philosophy />

      {/* SECTION 6: CHEF'S PROFILE — FEATURED */}
      <ChefProfile />

      {/* SECTION 7: TIMELINE — RESTAURANT HISTORY */}
      <Timeline />

      {/* SECTION 8: CTA — Book a Table */}
      <CTA />
    </div>
  );
}
