"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { galleryData } from "@/data/gallery";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[50vh] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={galleryData[5]?.url || "/images/eiliv-aceron-2EJCSbRb8g-unsplash.jpg"}
          alt="Menu"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]/40" />
      </div>

      <div className="relative z-10 text-center px-4 mt-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <SectionLabel>Our Menu</SectionLabel>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-white mt-4 mb-6">
            "Culinary Artistry<br />At Its Finest"
          </h1>
          <div className="w-[60px] h-[2px] bg-gold mx-auto mb-6" />
          <p className="font-body font-light text-[#A09880] text-sm tracking-wide">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link> / Menu
          </p>
        </motion.div>
      </div>
    </section>
  );
}
