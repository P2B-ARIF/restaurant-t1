"use client";

import AnimatedCounter from "./AnimatedCounter";
import type { SStat } from "@/types/sanity";

interface StatsBannerProps {
  stats: SStat[];
}

export default function StatsBanner({ stats }: StatsBannerProps) {
  return (
    <section className="py-20 bg-[#111111] border-y border-restaurant-border/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center divide-y sm:divide-y-0 sm:divide-x divide-restaurant-border/30">
          {stats.map((stat, i) => (
            <div key={i} className="pt-8 sm:pt-0 flex flex-col items-center justify-center">
              <span className="font-display text-5xl md:text-6xl font-semibold text-gold-shimmer mb-4">
                <AnimatedCounter 
                  end={parseInt(stat.value.replace(/[^0-9]/g, '')) || 0} 
                  suffix={stat.value.replace(/[0-9]/g, '')} 
                />
              </span>
              <div className="w-px h-10 bg-linear-to-b from-gold/50 to-transparent hidden lg:block mb-4" />
              <span className="font-body text-[#A09880] uppercase tracking-luxury text-xs font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
