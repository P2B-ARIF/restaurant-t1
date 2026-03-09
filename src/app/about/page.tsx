"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, MapPin, ChefHat, Heart } from "lucide-react";
import React from "react"; // Added to fix useInView ref issue

import { restaurantData } from "@/data/restaurant";
import { teamData } from "@/data/team";
import { galleryData } from "@/data/gallery";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Animated Counter Component
const AnimatedCounter = ({ end, duration = 2, suffix = "" }: { end: number, duration?: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      let animationFrame: number;

      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        
        // Easing function (easeOutExpo)
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        
        setCount(Math.floor(easeProgress * end));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(step);
        }
      };

      animationFrame = requestAnimationFrame(step);
      return () => cancelAnimationFrame(animationFrame);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

export default function AboutPage() {
  const timelineData = [
    { year: "2010", desc: "Founded in a small space in Gulshan" },
    { year: "2013", desc: "Expanded to 120-seat dining room" },
    { year: "2016", desc: "Awarded Best Fine Dining, Dhaka Food Awards" },
    { year: "2020", desc: "Launched seasonal tasting menu" },
    { year: "2025", desc: "Celebrating 15 years of excellence" }
  ];

  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">
      
      {/* SECTION 1: PAGE HERO */}
      <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={galleryData[9]?.url || restaurantData.aboutImage}
            alt="La Maison Team"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]/40" />
        </div>
        
        <div className="relative z-10 text-center px-4 mt-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <SectionLabel>About Us</SectionLabel>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-white mt-4 mb-6">
              "Our Story, Our<br />Passion, Our People"
            </h1>
            <div className="w-[60px] h-[2px] bg-gold mx-auto mb-6" />
            <p className="font-body font-light text-[#A09880] text-sm tracking-wide">
              <Link href="/" className="hover:text-gold transition-colors">Home</Link> / About
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: RESTAURANT STORY */}
      <section className="py-[120px] container mx-auto px-4 overflow-hidden">
        <div className="grid lg:grid-cols-[45%_55%] gap-16 items-center">
          
          <AnimateOnScroll>
            <div>
              <SectionLabel>The Beginning</SectionLabel>
              <h2 className="font-display text-4xl lg:text-5xl text-white mb-6 leading-tight">
                "Born From a Love<br />of Fine Cuisine"
              </h2>
              <div className="w-[60px] h-[2px] bg-gold mb-8" />
              
              <div className="font-body font-light text-restaurant-muted text-lg leading-relaxed space-y-6 mb-10">
                <p>
                  In 2010, La Maison opened its doors with a simple philosophy: to create an unpretentious space where culinary artistry meets genuine hospitality. What started as an intimate 40-seat bistro has evolved into a cornerstone of fine dining.
                </p>
                <p>
                  Every detail of our restaurant is designed to elevate the senses. From the custom-designed lighting that mimics soft candlelight to the acoustic paneling that ensures quiet conversations, we've crafted an environment that complements the complexity of our dishes.
                </p>
                <p>
                  Our commitment remains unchanged: sourcing the absolute best ingredients, treating them with immense respect, and presenting them with elegant simplicity.
                </p>
              </div>

              <div className="space-y-4">
                <blockquote className="font-display italic text-2xl text-gold border-l-2 border-gold/30 pl-6 py-1">
                  "Farm fresh ingredients, every day."
                </blockquote>
                <blockquote className="font-display italic text-2xl text-gold border-l-2 border-gold/30 pl-6 py-1">
                  "A new menu. Every season."
                </blockquote>
              </div>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[600px] w-full mt-10 lg:mt-0">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }}
              className="relative col-span-2 row-span-1 md:col-span-1 md:row-span-2 overflow-hidden outline outline-1 outline-gold/30 outline-offset-8"
            >
              <Image src={galleryData[0]?.url || ""} alt="Interior" fill className="object-cover" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} viewport={{ once: true }}
              className="relative overflow-hidden"
            >
              <Image src={galleryData[6]?.url || ""} alt="Prep" fill className="object-cover" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.6 }} viewport={{ once: true }}
              className="relative overflow-hidden"
            >
              <Image src={galleryData[8]?.url || ""} alt="Dining" fill className="object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: STATS BANNER */}
      <section className="py-20 bg-[#111111] border-y border-restaurant-border/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center divide-y sm:divide-y-0 sm:divide-x divide-restaurant-border/30">
            {[
              { num: 15, label: "Years of Excellence", suffix: "+" },
              { num: 200, label: "Dishes Crafted", suffix: "+" },
              { num: 50000, label: "Happy Guests", suffix: "+" },
              { num: 12, label: "Industry Awards", suffix: "" }
            ].map((stat, i) => (
              <div key={i} className="pt-8 sm:pt-0 flex flex-col items-center justify-center">
                <span className="font-display text-5xl md:text-6xl font-semibold text-gold-shimmer mb-4">
                  <AnimatedCounter end={stat.num} suffix={stat.suffix} />
                </span>
                <div className="w-[1px] h-10 bg-gradient-to-b from-gold/50 to-transparent hidden lg:block mb-4" />
                <span className="font-body text-[#A09880] uppercase tracking-luxury text-xs font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: MEET THE TEAM */}
      <section className="py-[120px] bg-restaurant-bg">
        <div className="container mx-auto px-4">
          <AnimateOnScroll>
            <SectionHeader 
              label="Our People" 
              title="&quot;The Minds Behind Every Dish&quot;" 
              subtext="Meet the dedicated professionals who turn ordinary ingredients into extraordinary experiences."
            />
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamData.map((member, i) => (
              <motion.div 
                key={member.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-square w-full mb-6 overflow-hidden rounded-sm group-hover:-translate-y-2 transition-transform duration-500">
                  <Image 
                    src={member.image} 
                    alt={member.name} 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                  />
                  {/* Gold Overlay Strip Bottom */}
                  <div className="absolute bottom-0 left-0 w-full h-[6px] bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </div>
                
                <div className="text-center group-hover:border-b-gold/50 border-b border-transparent pb-4 transition-colors duration-500">
                  <h3 className="font-display text-2xl text-white mb-2">{member.name}</h3>
                  <p className="font-body text-gold uppercase tracking-widest text-[10px] font-semibold mb-4">{member.role}</p>
                  <p className="font-body text-[#A09880] text-sm font-light leading-relaxed line-clamp-2 px-2">
                    {member.bio}
                  </p>
                  <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR VALUES / PHILOSOPHY */}
      <section className="py-[120px] bg-[#111111] border-y border-restaurant-border/20">
        <div className="container mx-auto px-4">
          <AnimateOnScroll>
            <SectionHeader 
              label="Our Philosophy" 
              title="&quot;What We Believe In&quot;" 
            />
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
            {[
              { title: "Locally Sourced", icon: MapPin, desc: "We partner with local farmers and suppliers to bring the freshest seasonal ingredients to your plate. Sustainability is at our core." },
              { title: "Culinary Craft", icon: ChefHat, desc: "Every recipe is a story. Our chefs refine each dish for months before it reaches our menu, balancing tradition with innovation." },
              { title: "Warm Hospitality", icon: Heart, desc: "Dining at La Maison is more than a meal — it's an experience you'll want to relive. Our service anticipates your every need." }
            ].map((value, i) => (
              <AnimateOnScroll key={i} className="bg-[#161616] p-8 border-l-2 border-gold/30 hover:border-gold transition-colors duration-500 shadow-xl">
                <value.icon className="w-12 h-12 text-gold mb-8" strokeWidth={1.5} />
                <h3 className="font-display text-3xl text-white mb-4">{value.title}</h3>
                <p className="font-body text-[#A09880] font-light leading-relaxed">
                  {value.desc}
                </p>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CHEF'S PROFILE — FEATURED */}
      <section className="py-[120px] bg-restaurant-bg">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-[45%_55%] gap-16 lg:gap-24 items-center">
            
            <AnimateOnScroll className="relative h-[700px] w-full group">
              <Image 
                src={teamData[0].image} 
                alt="Chef Marco Rossi" 
                fill 
                className="object-cover rounded-sm filter brightness-75 contrast-125 saturate-50 group-hover:saturate-100 transition-all duration-700" 
              />
              {/* Gold corner ornaments */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-gold translate-x-4 translate-y-4" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold -translate-x-4 -translate-y-4" />
            </AnimateOnScroll>

            <AnimateOnScroll>
              <SectionLabel>Executive Chef</SectionLabel>
              <h2 className="font-display italic text-5xl md:text-6xl text-white mb-6">
                "Chef {teamData[0].name}"
              </h2>
              <div className="w-[80px] h-[2px] bg-gold mb-8" />
              
              <div className="flex flex-wrap gap-4 mb-10">
                <Badge variant="outline" className="border-gold text-gold bg-gold/5 rounded-none uppercase tracking-widest text-[10px] py-1">Michelin Recommended</Badge>
                <Badge variant="outline" className="border-gold text-gold bg-gold/5 rounded-none uppercase tracking-widest text-[10px] py-1">Best Chef 2023</Badge>
              </div>

              <div className="font-body font-light text-[#A09880] leading-relaxed space-y-6 mb-12 text-lg">
                <p>
                  With roots in coastal Italy and classical training in Paris, Chef Rossi's culinary approach is a striking balance between rustic affection and refined precision.
                </p>
                <p>
                  {teamData[0].bio} He firmly believes that the kitchen is a laboratory of emotions, where ingredients are transformed into edible memories that resonate long after the last bite.
                </p>
                <p>
                  His signature dishes at La Maison reflect a deep respect for natural flavors, elevating humble produce to luxurious heights without unnecessary complication.
                </p>
              </div>

              <blockquote className="font-display italic text-3xl text-gold mb-10">
                "I cook with memory and instinct, not recipes."
              </blockquote>

              {/* Decorative Signature */}
              <div className="font-display italic text-4xl text-white/40 select-none">
                Alex Reed
              </div>
            </AnimateOnScroll>

          </div>
        </div>
      </section>

      {/* SECTION 7: TIMELINE — RESTAURANT HISTORY */}
      <section className="py-[140px] bg-[#111111] relative overflow-hidden">
        <div className="container mx-auto px-4">
          <AnimateOnScroll>
            <SectionHeader 
              label="Our Journey" 
              title="&quot;15 Years of Excellence&quot;" 
            />
          </AnimateOnScroll>

          <div className="relative max-w-4xl mx-auto mt-16">
            {/* Center Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gold/40 to-transparent -translate-x-1/2 hidden md:block" />

            <div className="space-y-16">
              {timelineData.map((item, index) => (
                <AnimateOnScroll 
                  key={item.year} 
                  className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-restaurant-surface border-2 border-gold rounded-full z-10 hidden md:block" />
                  
                  {/* Content Container (Half Width) */}
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pl-16 text-center md:text-left" : "md:pr-16 text-center md:text-right"}`}>
                    <div className="bg-[#161616] md:bg-transparent p-6 md:p-0 rounded-sm md:rounded-none border border-restaurant-border/20 md:border-none shadow-xl md:shadow-none">
                      <span className="font-display text-5xl md:text-6xl text-gold block mb-4">{item.year}</span>
                      <p className="font-body text-[#A09880] text-lg font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: CTA — Book a Table */}
      <section className="relative py-[140px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image src={galleryData[11]?.url || restaurantData.aboutImage} alt="Reserve Table" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/90" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center max-w-2xl">
          <AnimateOnScroll>
            <SectionLabel>Our Table Awaits</SectionLabel>
            <h2 className="font-display italic text-5xl md:text-6xl text-white mb-6">
              "Come Experience Our Story"
            </h2>
            <p className="font-body text-lg text-restaurant-muted mb-10 font-light max-w-lg mx-auto">
              Every visit creates a new memory. We'd love to be a part of yours.
            </p>
            
            <Button className="bg-gold text-black hover:bg-gold-light rounded-none h-16 px-12 font-body uppercase tracking-widest text-sm mb-10 w-full sm:w-auto transform hover:scale-105 transition-all shadow-[0_0_30px_rgba(201,168,76,0.3)]">
              Make a Reservation
              <ArrowRight className="ml-3 w-5 h-5" />
            </Button>
            
            <div>
              <p className="font-body text-sm font-light text-restaurant-faint mb-2">Or call us directly:</p>
              <a href={`tel:${restaurantData.phone.replace(/[^0-9+]/g, '')}`} className="font-body text-gold text-xl tracking-wide hover:text-white transition-colors">
                {restaurantData.phone}
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

    </div>
  );
}
