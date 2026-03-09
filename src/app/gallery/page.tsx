"use client";

import HeroSection from "@/components/sections/HeroSection";
import GallerySection from "./_sections/GallerySection";

export default function GalleryPage() {
  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">
      {/* SECTION 1: HERO */}
      <HeroSection
        title="Gallery"
        subtitle="Visual Stories From Our Kitchen"
        backgroundImage="/images/anna-pelzer-IGfIGpXnQ4M-unsplash.jpg"
        breadcrumb="Gallery"
      />


      {/* SECTION 2: GALLERY */}
      <GallerySection />
    </div>
  );
}
