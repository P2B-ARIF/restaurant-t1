"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { urlFor } from "@/sanity/lib/image";
import type { STeamMember } from "@/types/sanity";

import { Facebook, Instagram, Twitter, MessageSquare } from "lucide-react";

const platformIcons: Record<string, React.ElementType> = {
  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter,
  tripadvisor: MessageSquare,
};

interface TeamSectionProps {
  members: STeamMember[];
}

export default function TeamSection({ members }: TeamSectionProps) {
  if (!members || members.length === 0) return null;

  return (
    <section className="py-30 bg-slate-100">
      <div className="container mx-auto px-4">
        <AnimateOnScroll>
          <SectionHeader
            label="Our People"
            title='"The Minds Behind Every Dish"'
            subtext="Meet the dedicated professionals who turn ordinary ingredients into extraordinary experiences."
          />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((member, i) => (
            <motion.div
              key={member._id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-square w-full mb-6 overflow-hidden rounded-sm group-hover:-translate-y-2 transition-transform duration-500">
                <Image
                  src={urlFor(member.image)
                    .width(600)
                    .height(600)
                    .format("webp")
                    .url()}
                  alt={member.image?.alt ?? member.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute bottom-0 left-0 w-full h-1.5 bg-green translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </div>

              <div className="text-center group-hover:border-b-gray-500/50 border-b border-transparent pb-4 transition-colors duration-500">
                <h3 className="font-display text-2xl text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="font-body text-gray-700 uppercase tracking-widest text-[10px] font-semibold mb-4">
                  {member.role}
                </p>

                {member.socialLinks && member.socialLinks.length > 0 && (
                  <div className="flex items-center justify-center gap-4 mb-3">
                    {member.socialLinks?.map((link, idx) => {
                      const platform = link.platform.toLowerCase();
                      const IconComponent = platformIcons[platform];
                      if (!IconComponent) return null;
                      return (
                        <a
                          key={idx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-700 hover:text-gray-900 transition-colors duration-300"
                        >
                          <IconComponent size={20} strokeWidth={1.5} />
                        </a>
                      );
                    })}
                  </div>
                )}

                <p className="font-body text-gray-600 text-sm font-light leading-relaxed line-clamp-2 px-2">
                  {member.bio}
                </p>

                <div className="w-12 h-px bg-gray-300 mx-auto mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
