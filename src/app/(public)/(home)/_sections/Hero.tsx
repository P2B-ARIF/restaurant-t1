'use client';

import { SectionLabel } from '@/components/ui/SectionLabel';
import { Button } from '@/components/ui/button';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CalendarDays } from "lucide-react";
import Image from 'next/image';


const Hero = () => {
    const { scrollY } = useScroll();
    const heroY = useTransform(scrollY, [0, 1000], [0, 300]);

    return (
        <section className="relative h-dvh w-full flex items-center justify-center overflow-hidden">
            <motion.div style={{ y: heroY }} className="absolute inset-0 z-0 w-full h-[120%] -top-[10%]">
                <Image
                    src="/images/jason-leung-poI7DelFiVA-unsplash.jpg"
                    alt="La Maison Interior"
                    fill
                    className="object-cover"
                    priority
                />
            </motion.div>

            {/* Overlay */}
            <div className="absolute inset-0 z-10" style={{ background: "linear-gradient(to bottom, rgba(10,10,10,0.45) 0%, rgba(10,10,10,0.65) 50%, rgba(10,10,10,1) 100%)" }} />

            {/* Content */}
            <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-20">

                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
                    className="flex items-center justify-center gap-4 mb-8"
                >
                    <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                    <div className="w-12 h-px bg-gold" />
                    <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }}>
                    <SectionLabel>Fine Dining Experience</SectionLabel>
                </motion.div>

                <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 60, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="h-[2px] bg-gold mx-auto mb-8"
                />

                <h1 className="font-display italic text-white text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-8 drop-shadow-lg">
                    <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }} className="block">
                        "Where Every Meal
                    </motion.span>
                    <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.8 }} className="block">
                        Becomes a Memory"
                    </motion.span>
                </h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }}
                    className="font-body font-light md:text-lg lg:text-xl text-[#A09880] max-w-lg mx-auto mb-12"
                >
                    Crafted with passion, served with elegance in the heart of Dhaka.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <Button className="bg-gold text-[#0A0A0A] hover:bg-gold-light rounded-none h-13 md:h-14 px-6 md:px-8 font-body font-medium text-sm tracking-widest uppercase transition-all duration-300 w-full sm:w-auto">
                        Explore Menu
                        <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                    <Button variant="outline" className="border-gold text-gold hover:bg-gold/10 hover:text-gold rounded-none h-13 md:h-14 px-6 md:px-8 font-body text-sm tracking-widest uppercase transition-all duration-300 w-full sm:w-auto">
                        <CalendarDays className="mr-2 w-4 h-4" />
                        Reserve a Table
                    </Button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-4 right-10 flex flex-col items-center gap-4 z-20"
            >
                <span className="font-body font-light tracking-luxury text-[#8A6F2E] text-[10px]" style={{ writingMode: 'vertical-rl' }}>
                    SCROLL
                </span>
                <motion.div
                    animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="w-px h-12 bg-linear-to-b from-[#8A6F2E] to-transparent"
                />
            </motion.div>
        </section>
    )
}

export default Hero