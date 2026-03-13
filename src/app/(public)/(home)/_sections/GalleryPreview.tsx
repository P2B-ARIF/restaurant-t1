"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import type { SGalleryImage } from "@/types/sanity";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Plus, X } from "lucide-react";
import { useState, useEffect } from "react";

interface GalleryPreviewProps {
  data: {
    label: string;
    heading: string;
    featuredImages: SGalleryImage[];
  };
}

const GalleryPreview = ({ data }: GalleryPreviewProps) => {
  //   const [selectedImage, setSelectedImage] = useState<string | null>(null);

  //   // স্ক্রল লক করার জন্য (মোডাল ওপেন থাকলে পিছনের পেজ স্ক্রল হবে না)
  //   useEffect(() => {
  //     if (selectedImage) {
  //       document.body.style.overflow = "hidden";
  //     } else {
  //       document.body.style.overflow = "auto";
  //     }
  //     return () => {
  //       document.body.style.overflow = "auto";
  //     };
  //   }, [selectedImage]);

  return (
    <section id="gallery" className="py-[120px] bg-restaurant-surface">
      <div className="container mx-auto px-4">
        <AnimateOnScroll>
          <SectionHeader label={data.label} title={data.heading} />
        </AnimateOnScroll>

        <AnimateOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[250px] gap-4 mb-12">
            {data.featuredImages.map((img) => (
              <div
                key={img._id}
                // onClick={() => setSelectedImage(urlFor(img.image).url())}
                className={`relative overflow-hidden group cursor-zoom-in
                  ${img.orientation === "landscape" ? "md:col-span-2 lg:col-span-2" : ""}
                  ${img.orientation === "portrait" ? "md:row-span-2 lg:row-span-2" : ""}
                `}
              >
                <Image
                  src={urlFor(img.image)
                    .width(800)
                    .height(600)
                    .format("webp")
                    .url()}
                  alt={img.image?.alt ?? img.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay with Plus Icon */}
                {/* <div className="absolute inset-0 bg-[#0A0A0A]/0 group-hover:bg-[#0A0A0A]/40 transition-colors duration-500 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full border border-gold/50 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-500">
                    <Plus className="text-gold w-6 h-6" />
                  </div>
                </div> */}
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/gallery"
              className="font-body text-gold uppercase tracking-widest text-sm font-medium hover:underline hover:underline-offset-4 transition-all group inline-flex items-center"
            >
              Explore Full Gallery
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default GalleryPreview;
