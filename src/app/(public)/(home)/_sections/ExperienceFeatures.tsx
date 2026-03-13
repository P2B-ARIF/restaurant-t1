"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { SFeatureItem } from "@/types/sanity";

interface ExperienceFeaturesProps {
  features: SFeatureItem[];
}

const ExperienceFeatures = ({ features }: ExperienceFeaturesProps) => {
  return (
    <section className="py-[120px] bg-restaurant-bg border-y border-restaurant-border/20">
      <div className="container mx-auto px-4">
        <AnimateOnScroll>
          <SectionHeader
            label="The Verdure Experience"
            title='"Why Guests Love Us"'
          />
        </AnimateOnScroll>

        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pt-8"> */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:justify-center gap-12 pt-8">
          {features.map((feat, i) => (
            // <AnimateOnScroll key={i} className="text-center group">
            <AnimateOnScroll key={i} className="text-center group lg:w-1/4">
              <div className="relative mb-8">
                <span className="text-gold/20 font-display font-black text-7xl group-hover:text-gold/40 transition-colors duration-500">
                  {feat.number}
                </span>
              </div>
              <h3 className="font-display text-2xl text-white mb-4">
                {feat.title}
              </h3>
              <div className="w-12 h-px bg-gold mx-auto mb-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              <p className="font-body text-sm font-light text-restaurant-muted leading-relaxed">
                {feat.description}
              </p>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceFeatures;
