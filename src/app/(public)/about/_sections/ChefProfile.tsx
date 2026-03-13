"use client";

import Image from "next/image";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/badge";
import { urlFor } from "@/sanity/lib/image";
import type { STeamMember } from "@/types/sanity";

import {
  Facebook,
  Instagram,
  Twitter,
  MessageSquare,
  CloudCog,
} from "lucide-react";

// প্ল্যাটফর্ম অনুযায়ী আইকন ম্যাপিং
const platformIcons: Record<string, React.ElementType> = {
  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter,
  tripadvisor: MessageSquare, // Tripadvisor এর জন্য নির্দিষ্ট আইকন না থাকলে এটি ব্যবহার করা যায়
};

interface ChefProfileProps {
  chef: Pick<
    STeamMember,
    "name" | "role" | "bio" | "image" | "quote" | "socialLinks"
  >;
}

export default function ChefProfile({ chef }: ChefProfileProps) {
  if (!chef) return null;
  console.log(chef, "chef");
  return (
    <section className="py-[120px] bg-restaurant-bg">
      <div className="container mx-auto px-4 overflow-hidden w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <AnimateOnScroll className="relative h-[700px] w-full group">
            <Image
              src={urlFor(chef.image)
                .width(800)
                .height(1000)
                .format("webp")
                .url()}
              alt={chef.image?.alt ?? chef.name}
              fill
              className="object-cover rounded-sm filter brightness-75 contrast-125 saturate-50 group-hover:saturate-100 transition-all duration-700"
            />
            {/* Gold corner ornaments */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-gold translate-x-4 translate-y-4" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold -translate-x-4 -translate-y-4" />
          </AnimateOnScroll>

          <AnimateOnScroll>
            <SectionLabel>{chef.role}</SectionLabel>
            <h2 className="font-display italic text-5xl md:text-6xl text-white mb-6">
              "Chef {chef.name}"
            </h2>
            <div className="w-[80px] h-[2px] bg-gold mb-8" />

            {/* <div className="flex flex-wrap gap-4 mb-10">
              <Badge
                variant="outline"
                className="border-gold text-gold bg-gold/5 rounded-none uppercase tracking-widest text-[10px] py-1"
              >
                Michelin Recommended
              </Badge>
              <Badge
                variant="outline"
                className="border-gold text-gold bg-gold/5 rounded-none uppercase tracking-widest text-[10px] py-1"
              >
                Best Chef 2023
              </Badge>
            </div> */}

            <div className="font-body font-light text-[#A09880] leading-relaxed space-y-6 mb-12 text-lg">
              <p className="first-letter:text-4xl first-letter:font-display first-letter:text-gold first-letter:mr-2 first-letter:mb-2 first-letter:float-left">
                {chef.bio}
              </p>
            </div>

            {chef.quote && (
              <blockquote className="font-display italic text-3xl text-gold mb-10">
                "{chef.quote}"
              </blockquote>
            )}

            <div className="flex items-center gap-4 mb-5">
              {chef.socialLinks?.map((link, idx) => {
                // প্ল্যাটফর্ম নাম ছোট হাতের অক্ষরে নিয়ে আসা (case-sensitivity এড়াতে)
                const platform = link.platform.toLowerCase();
                const IconComponent = platformIcons[platform];

                // যদি আইকন খুঁজে না পাওয়া যায়, তবে কিছু রেন্ডার করবে না
                if (!IconComponent) return null;

                return (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold hover:text-white transition-colors duration-300"
                  >
                    <IconComponent size={20} strokeWidth={1.5} />
                  </a>
                );
              })}
            </div>

            {/* Decorative Signature */}
            <div className="font-display italic text-4xl text-white/40 select-none">
              {chef.name}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
