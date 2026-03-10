"use client";

import HeroSection from "@/components/sections/HeroSection";
import { GallerySkeleton } from "@/components/skeletons/GallerySkeleton";
import dynamic from "next/dynamic";

const GallerySection = dynamic(() => import("@/components/sections/GallerySection"), {
  loading: () => <GallerySkeleton />,
});

export default function GalleryPage() {
  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">
      {/* SECTION 1: HERO */}
      <HeroSection
        title="Gallery"
        subtitle="Visual Stories From Our Kitchen"
        backgroundImage={null}
        breadcrumb="Gallery"
      />


      {/* SECTION 2: GALLERY */}
      <GallerySection />
    </div>
  );
}
