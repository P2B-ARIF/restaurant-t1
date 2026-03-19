"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import type { SHeroData, SRestaurantInfo } from "@/types/sanity";

interface HeroProps {
  hero: SHeroData;
  info: SRestaurantInfo;
}

const Hero = ({ hero, info }: HeroProps) => {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 300]);

  // Today's hours
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const todayHours = info.businessHours?.find((h) => h.day === today);

  return (
    <section className="relative h-dvh w-full flex items-center justify-center overflow-hidden">
      <motion.div
        style={{ y: heroY }}
        className="absolute inset-0 z-0 w-full h-[120%] -top-[10%]"
      >
        <Image
          src={urlFor(hero.backgroundImage)
            .width(1920)
            .height(1080)
            .format("webp")
            .url()}
          alt={hero.backgroundImage?.alt ?? "Verdure Bistro Interior"}
          fill
          className="object-cover"
          priority
        />
      </motion.div>

      {/* Overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,10,0.45) 0%, rgba(10,10,10,0.65) 50%, rgba(10,10,10,1) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-red" />
          <div className="w-12 h-px bg-red" />
          <div className="w-1.5 h-1.5 rounded-full bg-red" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <SectionLabel className="text-white">Fine Dining Experience</SectionLabel>
        </motion.div>

        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 60, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="h-0.5 bg-red mx-auto mb-8"
        />

        <h1 className="font-display italic text-white text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-8 drop-shadow-lg">
          {hero.headingLine1 && (
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="block"
            >
              {hero.headingLine1}
            </motion.span>
          )}
          {hero.headingLine2 && (
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.8 }}
              className="block"
            >
              {hero.headingLine2}
            </motion.span>
          )}
          {hero.headingAccentLine && (
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.8 }}
              className="block text-white"
            >
              {hero.headingAccentLine}
            </motion.span>
          )}
        </h1>

        {hero.subtext && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="font-body font-light md:text-lg lg:text-xl text-gray-300 max-w-lg mx-auto mb-12"
          >
            {hero.subtext}
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          {hero.primaryBtnText && (
            <Link href={hero.primaryBtnLink ?? "/menu"}>
              <Button className="bg-red text-[#fffefe] hover:bg-red/90 rounded-none h-13 md:h-14 px-6 md:px-8 font-body font-medium text-sm tracking-widest uppercase transition-all duration-300 w-full sm:w-auto">
                {hero.primaryBtnText}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          )}
          {hero.secondaryBtnText && (
            <Link href={hero.secondaryBtnLink ?? "/reservation"}>
              <Button
                variant="outline"
                className="border-red text-red hover:bg-red/10 hover:text-red rounded-none h-13 md:h-14 px-6 md:px-8 font-body text-sm tracking-widest uppercase transition-all duration-300 w-full sm:w-auto"
              >
                <CalendarDays className="mr-2 w-4 h-4" />
                {hero.secondaryBtnText}
              </Button>
            </Link>
          )}
        </motion.div>
      </div>

      {/* Today Card Floating Overlay (Optional Integration) */}
      {todayHours && !todayHours.isClosed && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.8 }}
          className="hidden lg:block absolute bottom-16 right-16 bg-black/40 backdrop-blur-md rounded-none border border-green/30 p-5 min-w-[200px] shadow-2xl z-20"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
            <span className="text-white font-body text-[10px] tracking-widest uppercase">
              Open Today
            </span>
          </div>
          <p className="text-white font-display italic text-lg">
            {todayHours.openTime} — {todayHours.closeTime}
          </p>
          <p className="text-green/60 font-body text-[11px] mt-0.5 uppercase tracking-tighter">
            {today} · Walk-ins Welcome
          </p>
        </motion.div>
      )}

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-4 right-10 flex flex-col items-center gap-4 z-20"
      >
        <span
          className="font-body font-light tracking-luxury text-[#8A6F2E] text-[10px]"
          style={{ writingMode: "vertical-rl" }}
        >
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-px h-12 bg-linear-to-b from-[#8A6F2E] to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
