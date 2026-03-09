"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { teamData } from "@/data/team";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function TeamSection() {
  return (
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
                <div className="w-12 h-px bg-gold/50 mx-auto mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
