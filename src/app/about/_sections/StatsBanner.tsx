"use client";

import AnimatedCounter from "./AnimatedCounter";

export default function StatsBanner() {
  return (
    <section className="py-20 bg-[#111111] border-y border-restaurant-border/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center divide-y sm:divide-y-0 sm:divide-x divide-restaurant-border/30">
          {[
            { num: 15, label: "Years of Excellence", suffix: "+" },
            { num: 200, label: "Dishes Crafted", suffix: "+" },
            { num: 50000, label: "Happy Guests", suffix: "+" },
            { num: 12, label: "Industry Awards", suffix: "" }
          ].map((stat, i) => (
            <div key={i} className="pt-8 sm:pt-0 flex flex-col items-center justify-center">
              <span className="font-display text-5xl md:text-6xl font-semibold text-gold-shimmer mb-4">
                <AnimatedCounter end={stat.num} suffix={stat.suffix} />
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
