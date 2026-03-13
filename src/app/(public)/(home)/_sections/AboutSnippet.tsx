"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImage } from "@/types/sanity";

interface AboutSnippetProps {
  data: {
    label: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    btnText: string;
    image: SanityImage;
    stats: { value: string; label: string }[];
  };
}

const AboutSnippet = ({ data }: AboutSnippetProps) => {
  return (
    <section
      id="about"
      className="py-[120px] container mx-auto px-4 overflow-hidden"
    >
      <div className="grid lg:grid-cols-[55%_45%] gap-10 3xl:gap-20 items-center">
        <AnimateOnScroll className="relative">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative aspect-3/4 w-full max-w-xl mx-auto 3xl:mx-0 outline outline-gold/30 outline-offset-12"
          >
            <Image
              src={urlFor(data.image)
                .width(900)
                .height(1200)
                .format("webp")
                .url()}
              alt={data.image?.alt ?? data.heading}
              fill
              className="object-cover"
            />
          </motion.div>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <div>
            <SectionLabel>{data.label}</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl text-white mb-6 leading-tight">
              {data.heading}
            </h2>
            <div className="w-[60px] h-[2px] bg-gold mb-8" />

            <div className="font-body font-light text-restaurant-muted text-lg leading-relaxed space-y-6 mb-12">
              <p>{data.paragraph1}</p>
              <p>{data.paragraph2}</p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-8 mb-12 pb-12 border-b border-restaurant-border/50">
              {data?.stats?.map((stat, i) => (
                <div key={i}>
                  <p className="font-display text-3xl md:text-4xl text-gold mb-2">
                    {stat.value}
                  </p>
                  <p className="font-body font-light text-sm text-restaurant-faint">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="font-body text-gold uppercase tracking-widest text-sm font-medium hover:underline hover:underline-offset-4 transition-all group inline-flex items-center"
            >
              {data.btnText}
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default AboutSnippet;
