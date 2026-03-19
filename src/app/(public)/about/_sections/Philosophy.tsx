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
    <section className="py-30 bg-slate-100 border-y border-restaurant-border/20">
      <div className="container mx-auto px-4">
        <AnimateOnScroll>
          <SectionHeader 
            label={data.label} 
            title={data.heading} 
          />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
          {data.values.map((feature, i) => (
            <AnimateOnScroll key={i} className="bg-white p-8 border-l-2 border-gray-300 hover:border-gray-400 transition-colors duration-500 shadow-xl">
              <div className="font-display text-5xl text-gray-900 mb-8 border-b border-gray-500 pb-4">
                {feature.number}
              </div>
              <h3 className="font-display text-3xl text-gray-900 mb-4">{feature.title}</h3>
              <p className="font-body text-gray-600 font-light leading-relaxed">
                {feature.description}
              </p>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
