"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/button";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImage } from "@/types/sanity";
import Link from "next/link";

interface CTAProps {
  data: {
    heading: string;
    subtext: string;
    backgroundImage: SanityImage;
  };
}

export default function CTA({ data }: CTAProps) {
  if (!data) return null;

  return (
    <section className="relative py-[140px] flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <Image 
          src={urlFor(data.backgroundImage).width(1920).height(1080).format('webp').url()} 
          alt="Reserve Table" 
          fill 
          className="object-cover" 
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/90" />
      </div>
      
      <div className="relative z-10 container mx-auto px-4 text-center max-w-2xl">
        <AnimateOnScroll>
          <SectionLabel>Our Table Awaits</SectionLabel>
          <h2 className="font-display italic text-5xl md:text-6xl text-white mb-6">
            "{data.heading}"
          </h2>
          <p className="font-body text-lg text-restaurant-muted mb-10 font-light max-w-lg mx-auto">
            {data.subtext}
          </p>
          
          <Link href="/reservation">
            <Button className="bg-gold text-black hover:bg-gold-light rounded-none h-16 px-12 font-body uppercase tracking-widest text-sm mb-10 w-full sm:w-auto transform hover:scale-105 transition-all shadow-[0_0_30px_rgba(201,168,76,0.3)]">
              Make a Reservation
              <ArrowRight className="ml-3 w-5 h-5" />
            </Button>
          </Link>
          
          <div>
            <p className="font-body text-sm font-light text-restaurant-faint mb-2">Or visit our contact page for more info.</p>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
