"use client";

import Hero from "./_sections/Hero";
import MenuSection from "./_sections/MenuSection";

export default function MenuPage() {
  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">
      {/* SECTION 1: HERO */}
      <Hero />

      {/* SECTION 2: MENU */}
      <MenuSection />
    </div>
  );
}
