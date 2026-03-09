"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { galleryData } from "@/data/gallery";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[50vh] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={galleryData[8]?.url || "/images/jason-leung-poI7DelFiVA-unsplash.jpg"}
          alt="Dining Room"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/40" />
      </div>

      <div className="relative z-10 text-center px-4 mt-12 flex flex-col items-center">
        <AnimateOnScroll>
          <SectionLabel>Reservations</SectionLabel>
          <h1 className="font-display italic text-5xl md:text-6xl lg:text-7xl text-white mt-4 mb-6 drop-shadow-lg">
            "Secure Your Table at<br />La Maison"
          </h1>
          <p className="font-body font-light text-[#A09880] text-lg tracking-wide max-w-lg mx-auto">
            We recommend booking at least 24 hours in advance.
          </p>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
