"use client";

import { Instagram } from "lucide-react";

import { restaurantData } from "@/data/restaurant";

import HoursAndFindUs from "@/components/sections/HoursAndFindUs";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import AboutSnippet from "./_sections/AboutSnippet";
import ChefQuote from "./_sections/ChefQuote";
import ExperienceFeatures from "./_sections/ExperienceFeatures";
import FeaturedMenu from "./_sections/FeaturedMenu";
import GalleryPreview from "./_sections/GalleryPreview";
import Hero from "./_sections/Hero";
import ReservationCTA from "./_sections/ReservationCTA";
import Testimonials from "./_sections/Testimonials";


export default function Home() {


  return (
    <div className="bg-restaurant-bg min-h-screen relative overflow-hidden">

      {/* SECTION 1: HERO */}
      <Hero />

      {/* SECTION 2: MARQUEE STRIP */}
      <section className="bg-restaurant-surface border-y border-[rgba(201,168,76,0.12)] py-4 overflow-hidden flex whitespace-nowrap group">
        <div className="animate-marquee hover:paused flex gap-8 items-center font-display font-medium text-[#8A6F2E] text-lg tracking-luxury uppercase">
          {Array(8).fill("✦ BREAKFAST ✦ LUNCH ✦ DINNER ✦ PRIVATE DINING ✦ FINE WINE ✦ CATERING ✦ LIVE MUSIC ✦ SEASONAL MENU").map((text, i) => (
            <span key={i} className="mx-4">{text}</span>
          ))}
        </div>
      </section>

      {/* SECTION 3: ABOUT SNIPPET */}
      <AboutSnippet />

      {/* SECTION 4: FEATURED MENU */}
      <FeaturedMenu />

      {/* SECTION 5: EXPERIENCE FEATURES */}
      <ExperienceFeatures />

      {/* SECTION 6: CHEF'S QUOTE */}
      <ChefQuote />

      {/* SECTION 7: GALLERY PREVIEW */}
      <GalleryPreview />

      {/* SECTION 8: RESERVATION CTA BANNER */}
      <ReservationCTA />

      {/* SECTION 9: TESTIMONIALS */}
      <Testimonials />

      {/* SECTION 9.5: HOURS AND FIND US */}
      <HoursAndFindUs
        data={{
          businessHours: restaurantData.businessHours,
          address: restaurantData.address,
          phone: restaurantData.phone,
          email: restaurantData.email,
        }}
      />

      {/* SECTION 10: INSTAGRAM STRIP */}
      <section className="py-20 bg-restaurant-surface border-t border-restaurant-border/30">
        <div className="container mx-auto px-4 text-center">
          <AnimateOnScroll>
            <SectionLabel>Follow Our Journey</SectionLabel>
            <div className="flex justify-center mb-6">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-white transition-colors">
                <Instagram className="w-12 h-12 stroke-[1.5]" />
              </a>
            </div>
            <h3 className="font-display text-3xl text-white mb-4">@lamaison.dhaka</h3>
            <p className="font-body text-restaurant-muted text-sm font-light mb-8 max-w-md mx-auto">
              See our daily specials, exclusive behind the scenes, and share your memorable moments.
            </p>
            <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-black rounded-none h-12 px-8 font-body uppercase tracking-widest text-xs transition-colors">
              Follow on Instagram
            </Button>
          </AnimateOnScroll>
        </div>
      </section>

    </div>
  );
}
