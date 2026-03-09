"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface HeroSectionProps {
    title: string;
    subtitle: string;
    backgroundImage?: string | null;
    breadcrumb?: string | null;
}

export default function HeroSection({ title, subtitle, backgroundImage, breadcrumb }: HeroSectionProps) {

    const length = Math.floor(subtitle.split(" ").length / 2)
    const firstPart = subtitle.split(" ").slice(0, length).join(" ")
    const lastPart = subtitle.split(" ").slice(length).join(" ")

    return (
        <section className="relative h-[50vh] w-full flex items-center justify-center overflow-hidden mt-4">
            {backgroundImage && <div className="absolute inset-0 z-0">
                <Image
                    src={backgroundImage || "/images/jay-wennington-N_Y88TWmGwA-unsplash.jpg"}
                    alt="Contact Us"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]/40" />
            </div>}

            <div className="relative z-10 text-center px-4 mt-12">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                    <SectionLabel>{title}</SectionLabel>
                    <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-white mt-4 mb-6">
                        "{firstPart} <br /> {lastPart}"
                    </h1>
                    <div className="w-[60px] h-[2px] bg-gold mx-auto mb-6" />
                    <p className="font-body font-light text-[#A09880] text-sm tracking-wide">
                        <Link href="/" className="hover:text-gold transition-colors">Home</Link> / {breadcrumb}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
