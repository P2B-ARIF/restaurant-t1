"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImage } from "@/types/sanity";

interface ReservationCTAProps {
  data: {
    heading: string;
    subtext: string;
    tableAvailText: string;
    backgroundImage: SanityImage;
  };
  phone: string;
}

const ReservationCTA = ({ data, phone }: ReservationCTAProps) => {
  return (
    <section className="relative py-[140px] flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <Image
          src={urlFor(data.backgroundImage)
            .width(1920)
            .height(1080)
            .format("webp")
            .url()}
          alt="Reserve Table Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/90" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center max-w-2xl">
        <AnimateOnScroll>
          <SectionLabel>Our Table Awaits</SectionLabel>
          <h2 className="font-display italic text-5xl md:text-6xl text-white mb-6">
            {data.heading}
          </h2>
          <p className="font-body text-lg text-restaurant-muted mb-6 font-light">
            {data.subtext}
          </p>

          {data.tableAvailText && (
            <div className="flex items-center justify-center gap-3 mb-10">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="font-body text-gold uppercase tracking-widest text-xs">
                {data.tableAvailText} tables remaining tonight
              </span>
            </div>
          )}

          <Link href="/reservation">
            <Button className="bg-gold text-black hover:bg-gold-light rounded-none h-16 px-12 font-body uppercase tracking-widest text-sm transform hover:scale-105 transition-all shadow-[0_0_30px_rgba(201,168,76,0.3)] w-full sm:w-auto">
              Reserve Your Table
              <ArrowRight className="ml-3 w-5 h-5" />
            </Button>
          </Link>

          <div className="mt-10">
            <p className="font-body text-sm font-light text-restaurant-faint mb-2">
              Or call us directly:
            </p>
            <a
              href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
              className="font-body text-gold text-xl tracking-wide hover:text-white transition-colors"
            >
              {phone}
            </a>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default ReservationCTA;
