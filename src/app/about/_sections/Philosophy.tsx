"use client";

import { MapPin, ChefHat, Heart } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function Philosophy() {
  return (
    <section className="py-[120px] bg-[#111111] border-y border-restaurant-border/20">
      <div className="container mx-auto px-4">
        <AnimateOnScroll>
          <SectionHeader 
            label="Our Philosophy" 
            title="&quot;What We Believe In&quot;" 
          />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
          {[
            { title: "Locally Sourced", icon: MapPin, desc: "We partner with local farmers and suppliers to bring the freshest seasonal ingredients to your plate. Sustainability is at our core." },
            { title: "Culinary Craft", icon: ChefHat, desc: "Every recipe is a story. Our chefs refine each dish for months before it reaches our menu, balancing tradition with innovation." },
            { title: "Warm Hospitality", icon: Heart, desc: "Dining at La Maison is more than a meal — it's an experience you'll want to relive. Our service anticipates your every need." }
          ].map((value, i) => (
            <AnimateOnScroll key={i} className="bg-[#161616] p-8 border-l-2 border-gold/30 hover:border-gold transition-colors duration-500 shadow-xl">
              <value.icon className="w-12 h-12 text-gold mb-8" strokeWidth={1.5} />
              <h3 className="font-display text-3xl text-white mb-4">{value.title}</h3>
              <p className="font-body text-[#A09880] font-light leading-relaxed">
                {value.desc}
              </p>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
