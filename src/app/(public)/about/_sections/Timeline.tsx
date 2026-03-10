"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function Timeline() {
  const timelineData = [
    { year: "2010", desc: "Founded in a small space in Gulshan" },
    { year: "2013", desc: "Expanded to 120-seat dining room" },
    { year: "2016", desc: "Awarded Best Fine Dining, Dhaka Food Awards" },
    { year: "2020", desc: "Launched seasonal tasting menu" },
    { year: "2025", desc: "Celebrating 15 years of excellence" }
  ];

  return (
    <section className="py-[140px] bg-[#111111] relative overflow-hidden">
      <div className="container mx-auto px-4">
        <AnimateOnScroll>
          <SectionHeader 
            label="Our Journey" 
            title="&quot;15 Years of Excellence&quot;" 
          />
        </AnimateOnScroll>

        <div className="relative max-w-4xl mx-auto mt-16">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-transparent via-gold/40 to-transparent -translate-x-1/2 hidden md:block" />

          <div className="space-y-16">
            {timelineData.map((item, index) => (
              <AnimateOnScroll 
                key={item.year} 
                className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-restaurant-surface border-2 border-gold rounded-full z-10 hidden md:block" />
                
                {/* Content Container (Half Width) */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pl-16 text-center md:text-left" : "md:pr-16 text-center md:text-right"}`}>
                  <div className="bg-[#161616] md:bg-transparent p-6 md:p-0 rounded-sm md:rounded-none border border-restaurant-border/20 md:border-none shadow-xl md:shadow-none">
                    <span className="font-display text-5xl md:text-6xl text-gold block mb-4">{item.year}</span>
                    <p className="font-body text-[#A09880] text-lg font-light leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
