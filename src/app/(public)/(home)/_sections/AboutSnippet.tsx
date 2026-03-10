'use client';

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { restaurantData } from "@/data/restaurant";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const AboutSnippet = () => {
    return (
        <section id="about" className="py-[120px] container mx-auto px-4 overflow-hidden">
            <div className="grid lg:grid-cols-[55%_45%] gap-10 3xl:gap-20 items-center">

                <AnimateOnScroll className="relative">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative aspect-3/4 w-full max-w-xl mx-auto 3xl:mx-0 outline outline-gold/30 outline-offset-12"
                    >
                        <Image src={restaurantData.aboutImage} alt="Our Story" fill className="object-cover" />

                        {/* Floating Badge */}
                        <div className="absolute -bottom-6 -right-6 lg:-right-8 bg-[#0A0A0A] border border-gold/30 rounded-full px-8 py-4 shadow-2xl z-10 hidden sm:block">
                            <span className="font-display italic text-gold text-2xl whitespace-nowrap">Est. {restaurantData.established}</span>
                        </div>
                    </motion.div>
                </AnimateOnScroll>

                <AnimateOnScroll>
                    <div>
                        <SectionLabel>Our Story</SectionLabel>
                        <h2 className="font-display text-4xl lg:text-5xl text-white mb-6 leading-tight">
                            "A Culinary Journey<br />Like No Other"
                        </h2>
                        <div className="w-[60px] h-[2px] bg-gold mb-8" />

                        <div className="font-body font-light text-restaurant-muted text-lg leading-relaxed space-y-6 mb-12">
                            <p>
                                Founded by Executive Chef Alexander Reed, La Maison represents the pinnacle of modern gastronomy infused with timeless tradition. What began as a passionate endeavor to redefine fine dining has blossomed into an award-winning destination.
                            </p>
                            <p>
                                We source our ingredients from the finest local artisans and global purveyors, ensuring every dish tells a story of authenticity, creativity, and uncompromising quality.
                            </p>
                        </div>

                        {/* Stats Row */}
                        <div className="grid grid-cols-3 gap-8 mb-12 pb-12 border-b border-restaurant-border/50">
                            {restaurantData.stats.map((stat, i) => (
                                <div key={i}>
                                    <p className="font-display text-3xl md:text-4xl text-gold mb-2">{stat.value}</p>
                                    <p className="font-body font-light text-sm text-restaurant-faint">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        <Link href="/team" className="font-body text-gold uppercase tracking-widest text-sm font-medium hover:underline hover:underline-offset-4 transition-all group inline-flex items-center">
                            Meet Our Team
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                        </Link>
                    </div>
                </AnimateOnScroll>
            </div>
        </section>
    )
}

export default AboutSnippet