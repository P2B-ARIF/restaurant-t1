"use client";

import Image from "next/image";
import { teamData } from "@/data/team";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/badge";

export default function ChefProfile() {
  return (
    <section className="py-[120px] bg-restaurant-bg">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-[45%_55%] gap-16 lg:gap-24 items-center">
          
          <AnimateOnScroll className="relative h-[700px] w-full group">
            <Image 
              src={teamData[0].image} 
              alt="Chef Marco Rossi" 
              fill 
              className="object-cover rounded-sm filter brightness-75 contrast-125 saturate-50 group-hover:saturate-100 transition-all duration-700" 
            />
            {/* Gold corner ornaments */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-gold translate-x-4 translate-y-4" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold -translate-x-4 -translate-y-4" />
          </AnimateOnScroll>

          <AnimateOnScroll>
            <SectionLabel>Executive Chef</SectionLabel>
            <h2 className="font-display italic text-5xl md:text-6xl text-white mb-6">
              "Chef {teamData[0].name}"
            </h2>
            <div className="w-[80px] h-[2px] bg-gold mb-8" />
            
            <div className="flex flex-wrap gap-4 mb-10">
              <Badge variant="outline" className="border-gold text-gold bg-gold/5 rounded-none uppercase tracking-widest text-[10px] py-1">Michelin Recommended</Badge>
              <Badge variant="outline" className="border-gold text-gold bg-gold/5 rounded-none uppercase tracking-widest text-[10px] py-1">Best Chef 2023</Badge>
            </div>

            <div className="font-body font-light text-[#A09880] leading-relaxed space-y-6 mb-12 text-lg">
              <p>
                With roots in coastal Italy and classical training in Paris, Chef Rossi's culinary approach is a striking balance between rustic affection and refined precision.
              </p>
              <p>
                {teamData[0].bio} He firmly believes that the kitchen is a laboratory of emotions, where ingredients are transformed into edible memories that resonate long after the last bite.
              </p>
              <p>
                His signature dishes at La Maison reflect a deep respect for natural flavors, elevating humble produce to luxurious heights without unnecessary complication.
              </p>
            </div>

            <blockquote className="font-display italic text-3xl text-gold mb-10">
              "I cook with memory and instinct, not recipes."
            </blockquote>

            {/* Decorative Signature */}
            <div className="font-display italic text-4xl text-white/40 select-none">
              Alex Reed
            </div>
          </AnimateOnScroll>

        </div>
      </div>
    </section>
  );
}
