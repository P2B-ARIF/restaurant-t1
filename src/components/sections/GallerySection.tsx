"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Instagram } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { urlFor } from "@/sanity/lib/image";
import type { SGalleryImage, SGalleryPageData } from "@/types/sanity";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface GallerySectionProps {
  images: SGalleryImage[];
  instagram: SGalleryPageData["instagramSection"];
}

export default function GallerySection({
  images,
  instagram,
}: GallerySectionProps) {
  const [activeTab, setActiveTab] = useState("all");

  const filteredImages =
    activeTab === "all"
      ? images
      : images.filter(
          (img) => img.category.toLowerCase() === activeTab.toLowerCase(),
        );

  const categories = [
    "all",
    ...new Set(images.map((img) => img.category.toLowerCase())),
  ];

  return (
    <div className="bg-restaurant-bg">
      {/* SECTION 2: FILTER TABS + MASONRY GRID */}
      <section className="py-25 min-h-screen bg-slate-100">
        <div className="container mx-auto px-4">
          <AnimateOnScroll className="flex flex-col items-center mb-16">
            <Tabs
              defaultValue="all"
              className="w-full flex justify-center"
              onValueChange={setActiveTab}
            >
              <TabsList className="bg-gray-800 rounded-none border-b border-restaurant-border/30 w-full sm:w-auto h-auto p-0 flex flex-wrap justify-center">
                {categories.map((cat) => (
                  <TabsTrigger
                    key={cat}
                    value={cat}
                    className="font-body uppercase tracking-widest text-xs px-6 py-4 rounded-none data-[state=active]:bg-gold data-[state=active]:text-[#0A0A0A] text-restaurant-muted hover:text-gold transition-colors"
                  >
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </AnimateOnScroll>

          {/* Masonry Grid Setup */}
          <div
            className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4 max-w-7xl mx-auto"
            style={{ columnFill: "balance" }}
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((img, i) => (
                <motion.div
                  key={img._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="relative break-inside-avoid rounded-sm overflow-hidden group cursor-pointer"
                >
                  <div
                    className="relative w-full"
                    style={{
                      paddingBottom:
                        img.orientation === "portrait"
                          ? "150%"
                          : img.orientation === "landscape"
                            ? "66%"
                            : "100%",
                    }}
                  >
                    <Image
                      src={urlFor(img.image).width(800).url()}
                      alt={img.image?.alt ?? img.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                  </div>

                  <div className="absolute inset-0 bg-[#0a0a0a]/0 group-hover:bg-[#0a0a0a]/50 transition-colors duration-500 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 z-10">
                    <span className="font-body text-gold uppercase tracking-widest text-xs mt-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-150">
                      {img.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 3: INSTAGRAM FEED TEASER */}
      {instagram && (
        <section className="py-[100px] bg-[#111111] overflow-hidden">
          <div className="container mx-auto px-4 max-w-6xl">
            <AnimateOnScroll className="text-center mb-12">
              <h2 className="font-display italic text-4xl lg:text-5xl text-gold mb-4 hover:scale-105 transition-transform cursor-pointer w-fit mx-auto">
                {instagram.instagramHandle}
              </h2>
              <p className="font-body font-light text-restaurant-muted text-lg">
                {instagram.heading}
              </p>
            </AnimateOnScroll>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-1 md:gap-4 mb-16">
              {images
                .filter((img) => img.featured)
                .slice(0, 6)
                .map((img, i) => (
                  <AnimateOnScroll key={`ig-${i}`} delay={i * 0.1}>
                    <div className="relative aspect-square group overflow-hidden bg-[#0A0A0A]">
                      <Image
                        src={urlFor(img.image).width(600).height(600).url()}
                        alt="Instagram Post"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                      />
                    </div>
                  </AnimateOnScroll>
                ))}
            </div>

            <AnimateOnScroll className="flex justify-center">
              <a
                href={`https://instagram.com/${instagram.instagramHandle.replace("@", "")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="border-gold text-gold hover:bg-gold hover:text-white rounded-none h-14 px-8 font-body uppercase tracking-widest text-sm w-fit transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,168,76,0.3)] gap-3 flex items-center"
                >
                  <Instagram className="w-4 h-4" /> Go to Instagram
                </Button>
              </a>
            </AnimateOnScroll>
          </div>
        </section>
      )}

      {/* SECTION 4: PHOTO CTA */}
      <section className="py-25 bg-white border-t border-gold/10 text-center relative overflow-hidden">
        <div className="absolute -left-10 -bottom-10 opacity-[0.2] text-gray-500 pointer-events-none">
          <Instagram className="w-96 h-96 pt-8 pb-10 " />
        </div>
        <AnimateOnScroll className="relative z-10 container mx-auto px-4">
          <p className="font-body font-light text-restaurant-muted text-xl lg:text-3xl mb-4 tracking-wide">
            "Dine with us and share your experience"
          </p>
          <div className="font-display italic text-green-600 text-4xl lg:text-6xl drop-shadow-md">
            {instagram?.hashtag || "#VerdureBistro"}
          </div>
        </AnimateOnScroll>
      </section>
    </div>
  );
}
