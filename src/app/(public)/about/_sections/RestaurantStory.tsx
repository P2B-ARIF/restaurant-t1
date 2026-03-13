"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { motion } from "framer-motion";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImage } from "@/types/sanity";

interface RestaurantStoryProps {
  data: {
    label: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
    highlightQuote: string;
    images: SanityImage[];
  };
}

export default function RestaurantStory({ data }: RestaurantStoryProps) {
  return (
    <section className="py-[120px] container mx-auto px-4 overflow-hidden">
      <div className="grid lg:grid-cols-[45%_55%] gap-16 items-center">

        <AnimateOnScroll>
          <div>
            <SectionLabel>{data.label}</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl text-white mb-6 leading-tight">
              {data.heading}
            </h2>
            <div className="w-[60px] h-[2px] bg-gold mb-8" />

            <div className="font-body font-light text-restaurant-muted text-lg leading-relaxed space-y-6 mb-10">
              <p>{data.paragraph1}</p>
              <p>{data.paragraph2}</p>
              <p>{data.paragraph3}</p>
            </div>

            <div className="space-y-4">
              {data.highlightQuote && (
                <blockquote className="font-display italic text-2xl text-gold border-l-2 border-gold/30 pl-6 py-1">
                  "{data.highlightQuote}"
                </blockquote>
              )}
            </div>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[600px] w-full mt-10 lg:mt-0">
          {data.images?.[0] && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }}
              className="relative col-span-2 row-span-1 md:col-span-1 md:row-span-2 overflow-hidden outline-1 outline-gold/30 outline-offset-8"
            >
              <Image 
                src={urlFor(data.images[0]).width(800).height(1200).format('webp').url()} 
                alt={data.images[0]?.alt ?? "Interior"} 
                fill 
                className="object-cover" 
              />
            </motion.div>
          )}
          {data.images?.[1] && (
            <motion.div
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} viewport={{ once: true }}
              className="relative overflow-hidden"
            >
              <Image 
                src={urlFor(data.images[1]).width(600).height(600).format('webp').url()} 
                alt={data.images[1]?.alt ?? "Prep"} 
                fill 
                className="object-cover" 
              />
            </motion.div>
          )}
          {data.images?.[2] && (
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.6 }} viewport={{ once: true }}
              className="relative overflow-hidden"
            >
              <Image 
                src={urlFor(data.images[2]).width(600).height(600).format('webp').url()} 
                alt={data.images[2]?.alt ?? "Dining"} 
                fill 
                className="object-cover" 
              />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
