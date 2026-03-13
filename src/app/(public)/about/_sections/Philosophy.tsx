"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { SFeatureItem } from "@/types/sanity";

interface PhilosophyProps {
  data: {
    label: string;
    heading: string;
    values: SFeatureItem[];
  };
}

export default function Philosophy({ data }: PhilosophyProps) {
  return (
    <section className="py-[120px] bg-[#111111] border-y border-restaurant-border/20">
      <div className="container mx-auto px-4">
        <AnimateOnScroll>
          <SectionHeader 
            label={data.label} 
            title={data.heading} 
          />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
          {data.values.map((feature, i) => (
            <AnimateOnScroll key={i} className="bg-[#161616] p-8 border-l-2 border-gold/30 hover:border-gold transition-colors duration-500 shadow-xl">
              <div className="font-display text-5xl text-gold/20 mb-8 border-b border-gold/10 pb-4">
                {feature.number}
              </div>
              <h3 className="font-display text-3xl text-white mb-4">{feature.title}</h3>
              <p className="font-body text-[#A09880] font-light leading-relaxed">
                {feature.description}
              </p>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
