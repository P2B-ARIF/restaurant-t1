"use client";

import HeroSection from "@/components/sections/HeroSection";
import { MenuSkeleton } from "@/components/skeletons/MenuSkeleton";
import dynamic from "next/dynamic";

const MenuSection = dynamic(() => import("@/components/sections/MenuSection"), {
  loading: () => <MenuSkeleton />,
});

export default function MenuPage() {
  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">
      {/* SECTION 2: MENU */}
      <MenuSection />
    </div>
  );
}
