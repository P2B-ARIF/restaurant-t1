"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { galleryData } from "@/data/gallery";
import { motion } from "framer-motion";
import Image from "next/image";

export default function RestaurantStory() {
  return (
    <section className="py-[120px] container mx-auto px-4 overflow-hidden">
      <div className="grid lg:grid-cols-[45%_55%] gap-16 items-center">

        <AnimateOnScroll>
          <div>
            <SectionLabel>The Beginning</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl text-white mb-6 leading-tight">
              "Born From a Love<br />of Fine Cuisine"
            </h2>
            <div className="w-[60px] h-[2px] bg-gold mb-8" />

            <div className="font-body font-light text-restaurant-muted text-lg leading-relaxed space-y-6 mb-10">
              <p>
                In 2010, La Maison opened its doors with a simple philosophy: to create an unpretentious space where culinary artistry meets genuine hospitality. What started as an intimate 40-seat bistro has evolved into a cornerstone of fine dining.
              </p>
              <p>
                Every detail of our restaurant is designed to elevate the senses. From the custom-designed lighting that mimics soft candlelight to the acoustic paneling that ensures quiet conversations, we've crafted an environment that complements the complexity of our dishes.
              </p>
              <p>
                Our commitment remains unchanged: sourcing the absolute best ingredients, treating them with immense respect, and presenting them with elegant simplicity.
              </p>
            </div>

            <div className="space-y-4">
              <blockquote className="font-display italic text-2xl text-gold border-l-2 border-gold/30 pl-6 py-1">
                "Farm fresh ingredients, every day."
              </blockquote>
              <blockquote className="font-display italic text-2xl text-gold border-l-2 border-gold/30 pl-6 py-1">
                "A new menu. Every season."
              </blockquote>
            </div>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[600px] w-full mt-10 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }}
            className="relative col-span-2 row-span-1 md:col-span-1 md:row-span-2 overflow-hidden outline-1 outline-gold/30 outline-offset-8"
          >
            <Image src={galleryData[0]?.url || ""} alt="Interior" fill className="object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} viewport={{ once: true }}
            className="relative overflow-hidden"
          >
            <Image src={galleryData[6]?.url || ""} alt="Prep" fill className="object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.6 }} viewport={{ once: true }}
            className="relative overflow-hidden"
          >
            <Image src={galleryData[8]?.url || ""} alt="Dining" fill className="object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
