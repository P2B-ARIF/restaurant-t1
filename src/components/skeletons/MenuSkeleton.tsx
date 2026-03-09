"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function MenuSkeleton() {
  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">
      {/* HERO SKELETON */}
      <section className="relative h-[60vh] w-full flex items-center justify-center">
        <Skeleton className="absolute inset-0 z-0 bg-[#161616]" />
        <div className="relative z-10 text-center flex flex-col items-center">
          <SectionLabel>Our Menu</SectionLabel>
          <Skeleton className="h-16 w-[40vw] mt-4 mb-8 bg-restaurant-border/20 rounded-none" />
          <Skeleton className="h-8 w-[20vw] bg-restaurant-border/20 rounded-none" />
        </div>
      </section>

      {/* FILTER + GRID SKELETON */}
      <section className="py-20">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <aside className="lg:w-[280px] shrink-0 space-y-12">
            <Skeleton className="h-[400px] w-full bg-[#161616] rounded-none border border-restaurant-border/10" />
          </aside>
          
          {/* Grid */}
          <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <Skeleton key={i} className="h-[480px] w-full bg-[#161616] rounded-none border border-restaurant-border/10" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
