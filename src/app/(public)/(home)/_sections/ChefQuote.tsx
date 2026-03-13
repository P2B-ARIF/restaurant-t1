'use client';
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll';
import { motion, useScroll, useTransform } from "framer-motion";
import Image from 'next/image';
import { useRef } from 'react';
import { urlFor } from '@/sanity/lib/image';
import type { SRestaurantInfo } from '@/types/sanity';

interface ChefQuoteProps {
    data: SRestaurantInfo['chefQuote'];
}

const ChefQuote = ({ data }: ChefQuoteProps) => {
    // Parallax for Chef Quote
    const quoteRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: quoteRef,
        offset: ["start end", "end start"]
    });
    const quoteBgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

    return (
        <section ref={quoteRef} className="relative py-[160px] overflow-hidden">
            {/* Background with Parallax */}
            <motion.div
                style={{ y: quoteBgY }}
                className="absolute inset-0 z-0 w-full h-[120%] -top-[10%]"
            >
                <Image 
                    src={urlFor(data.backgroundImage).width(1920).height(1080).format('webp').url()} 
                    alt="Atmospheric cooking" 
                    fill 
                    className="object-cover grayscale" 
                />
            </motion.div>
            <div className="absolute inset-0 z-10 bg-[#0A0A0A]/85 backdrop-blur-[2px]" />

            <div className="relative z-20 container mx-auto px-4 max-w-3xl text-center">
                <AnimateOnScroll>
                    <span className="absolute -top-16 left-0 font-display text-[160px] text-gold/20 leading-none pointer-events-none">"</span>
                    <blockquote className="font-display italic text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-12 relative z-10 drop-shadow-lg">
                        {data.quoteText}
                    </blockquote>
                    
                    {/* Chef Image Overlay Logic from User Request 5G */}
                    <div className="flex flex-col items-center">
                        <div className="relative w-32 h-40 mb-8 outline outline-gold/20 outline-offset-8">
                            <Image
                                src={urlFor(data.chefImage).width(400).height(500).format('webp').url()}
                                alt={data.chefImage?.alt ?? data.author}
                                fill
                                className="object-cover object-top"
                            />
                        </div>
                        <div className="w-20 h-[2px] bg-gold mb-8" />
                        <cite className="not-italic block">
                            <span className="block font-body text-gold uppercase tracking-luxury text-sm mb-2">— {data.author}</span>
                            <span className="block font-body text-restaurant-muted text-xs tracking-widest uppercase">{data.role}</span>
                        </cite>
                    </div>
                </AnimateOnScroll>
            </div>
        </section>
    )
}

export default ChefQuote