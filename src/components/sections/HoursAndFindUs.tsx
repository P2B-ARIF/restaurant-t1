"use client";

import { Badge } from "@/components/ui/badge";
import { urlFor } from "@/sanity/lib/image";
import type { SRestaurantInfo } from "@/types/sanity";
import { motion } from "framer-motion";
import { CalendarDays, Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

interface Props {
  info: SRestaurantInfo;
}

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function HoursAndFindUs({ info }: Props) {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden flex items-center justify-center bg-restaurant-bg">
      {/* Background with modern parallax and blur */}
      <div className="absolute inset-0 z-0">
        <Image
          src={urlFor(info.logo).width(1920).height(1080).format("webp").url()}
          alt="Restaurant Ambiance"
          fill
          className="object-cover opacity-30 grayscale"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#0A0A0A] via-[#0A0A0A]/95 to-[#0A0A0A]/60" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="bg-[#111111]/60 backdrop-blur-xl border border-[rgba(201,168,76,0.15)] shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/5">
            {/* LEFT: HOURS */}
            <div className="p-8 md:p-12 lg:p-16 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 transition-transform duration-700 group-hover:scale-150" />

              <motion.div
                variants={itemVariants}
                className="flex items-center gap-4 mb-10 relative"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20">
                  <Clock className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-display text-3xl text-white">
                    Opening Hours
                  </h3>
                  <p className="font-body text-restaurant-muted text-sm font-light mt-1 w-full flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    Join us for an unforgettable experience
                  </p>
                </div>
              </motion.div>

              <div className="space-y-1 relative">
                {info.businessHours.map((hour, i) => {
                  const isToday = hour.day === today;
                  return (
                    <motion.div
                      key={hour.day}
                      variants={itemVariants}
                      className={`flex justify-between items-center py-3 px-4 rounded-none transition-colors duration-300 ${
                        isToday
                          ? "bg-gold/10 border border-gold/20"
                          : "hover:bg-white/2"
                      }`}
                    >
                      <span
                        className={`font-body text-base ${
                          isToday
                            ? "text-gold font-medium"
                            : "text-[#F5F0E8] font-light"
                        }`}
                      >
                        {hour.day}
                        {isToday && (
                          <span className="ml-3 text-[10px] uppercase  text-gold font-bold">
                            Today
                          </span>
                        )}
                      </span>

                      {hour.isClosed ? (
                        <Badge
                          variant="outline"
                          className="border-red-900/50 bg-red-950/30 text-red-200 text-xs font-normal rounded px-3 py-1"
                        >
                          Closed
                        </Badge>
                      ) : (
                        <span
                          className={`font-body text-[15px] ${
                            isToday
                              ? "text-gold font-medium"
                              : "text-restaurant-muted font-light"
                          }`}
                        >
                          {hour.openTime}{" "}
                          <span className="opacity-50 mx-1">—</span>{" "}
                          {hour.closeTime}
                        </span>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT: FIND US */}
            <div className="p-8 md:p-12 lg:p-16 bg-linear-to-br from-transparent to-[#050505]/80 relative overflow-hidden group">
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 transition-transform duration-700 group-hover:scale-150" />

              <motion.div
                variants={itemVariants}
                className="flex items-center gap-4 mb-10 relative"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-display text-3xl text-white">Find Us</h3>
                  <p className="font-body text-restaurant-muted text-sm font-light mt-1">
                    Get in touch or visit our location
                  </p>
                </div>
              </motion.div>

              <div className="space-y-8 relative">
                {/* Address */}
                <motion.div
                  variants={itemVariants}
                  className="group/item flex gap-5"
                >
                  <div className="mt-1 bg-white/5 w-10 h-10 rounded-full flex items-center justify-center group-hover/item:bg-gold/20 group-hover/item:border border-gold/30 transition-all duration-300 shrink-0">
                    <MapPin className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-body text-white font-medium mb-2 uppercase tracking-wider text-xs">
                      Address
                    </h4>
                    {info.address.split("\n").map((line, i) => (
                      <p
                        key={i}
                        className="text-[#A09880] font-body font-light text-base leading-relaxed"
                      >
                        {line}
                      </p>
                    ))}
                    <a
                      href={info.mapEmbedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block text-gold text-xs uppercase tracking-widest hover:text-white transition-colors border-b border-gold hover:border-white pb-1"
                    >
                      Get Directions →
                    </a>
                  </div>
                </motion.div>

                <div className="w-full h-px bg-linear-to-r from-transparent via-white/5 to-transparent" />

                {/* Contact grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <motion.div
                    variants={itemVariants}
                    className="group/item flex gap-4"
                  >
                    <div className="bg-white/5 w-10 h-10 rounded-full flex items-center justify-center group-hover/item:bg-gold/20 group-hover/item:border border-gold/30 transition-all duration-300 shrink-0">
                      <Phone className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-body text-white font-medium mb-1 uppercase tracking-wider text-xs">
                        Phone
                      </h4>
                      <a
                        href={`tel:${info.phone.replace(/[^0-9+]/g, "")}`}
                        className="text-[#A09880] font-body font-light text-sm hover:text-gold transition-colors duration-300 block"
                      >
                        {info.phone}
                      </a>
                    </div>
                  </motion.div>

                  <motion.div
                    variants={itemVariants}
                    className="group/item flex gap-4"
                  >
                    <div className="bg-white/5 w-10 h-10 rounded-full flex items-center justify-center group-hover/item:bg-gold/20 group-hover/item:border border-gold/30 transition-all duration-300 shrink-0">
                      <Mail className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-body text-white font-medium mb-1 uppercase tracking-wider text-xs">
                        Email
                      </h4>
                      <a
                        href={`mailto:${info.email}`}
                        className="text-[#A09880] font-body font-light text-sm hover:text-gold transition-colors duration-300 block"
                      >
                        {info.email}
                      </a>
                    </div>
                  </motion.div>
                </div>

                <div className="w-full h-px bg-linear-to-r from-transparent via-white/5 to-transparent" />

                {/* Reservation Hint */}
                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-4 bg-white/2 p-4 rounded-none border border-white/5"
                >
                  <CalendarDays className="w-5 h-5 text-restaurant-muted shrink-0" />
                  <p className="text-restaurant-muted font-body font-light text-sm">
                    Planning a visit? We recommend{" "}
                    <a
                      href="/reservation"
                      className="text-gold hover:underline underline-offset-4 font-medium"
                    >
                      reserving your table
                    </a>{" "}
                    in advance.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
