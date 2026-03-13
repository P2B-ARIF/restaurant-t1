"use client";

import { Badge } from "@/components/ui/badge";
import { motion, Variants } from "framer-motion";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import Link from "next/link";
import type { SRestaurantInfo } from "@/types/sanity";
import Image from "next/image";

interface FooterProps {
  info: SRestaurantInfo;
}

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "About", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Reservations", href: "/reservation" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
};

export function Footer({ info }: FooterProps) {
  const currentDay = new Date().toLocaleDateString("en-US", {
    weekday: "long",
  });

  return (
    <footer className="bg-restaurant-surface overflow-hidden pt-20">
      {/* Top Gold Divider */}
      <div className="w-full h-px bg-linear-to-r from-transparent via-[#C9A84C]/50 to-transparent mb-16" />

      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
        >
          {/* Column 1: Brand */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <Link href="/" className="flex flex-col mb-6 w-fit">
              {/* <div className="flex items-baseline">
                <span className="font-display italic text-[#C9A84C] text-[32px] mr-1">Verdure</span>
                <span className="font-display text-white text-[32px]">Bistro</span>
              </div> */}
              <Image
                src="/logo/logo.png"
                alt="Logo"
                width={100}
                height={100}
                className="h-12 object-contain"
              />
            </Link>

            <p className="text-restaurant-muted text-sm leading-relaxed mb-8 max-w-[280px]">
              {info.description?.split(".")[0]}. Experience culinary excellence
              in every bite.
            </p>

            <div className="flex gap-4 mt-auto">
              {info.socialLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-restaurant-border flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C] hover:text-black transition-all duration-300 transform hover:scale-110"
                >
                  {link.platform.toLowerCase() === "instagram" ? (
                    <Instagram size={18} />
                  ) : link.platform.toLowerCase() === "facebook" ? (
                    <Facebook size={18} />
                  ) : link.platform.toLowerCase() === "twitter" ? (
                    <Twitter size={18} />
                  ) : (
                    <Mail size={18} />
                  )}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-display text-[#C9A84C] tracking-luxury text-sm uppercase font-semibold mb-8 flex items-center gap-3">
              <span className="w-6 h-px bg-[#C9A84C]" />
              Navigate
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-restaurant-muted hover:text-[#C9A84C] transition-all duration-300 inline-block hover:translate-x-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Hours */}
          <motion.div variants={itemVariants}>
            <h4 className="font-display text-[#C9A84C] tracking-luxury text-sm uppercase font-semibold mb-8 flex items-center gap-3">
              <span className="w-6 h-px bg-[#C9A84C]" />
              Hours
            </h4>
            <ul className="space-y-3">
              {info.businessHours.map((hour) => {
                const isToday =
                  currentDay.toLowerCase() === hour.day.toLowerCase();
                return (
                  <li
                    key={hour.day}
                    className={`flex justify-between items-center text-sm py-1 border-b border-restaurant-border/30 last:border-0 ${
                      isToday
                        ? "text-[#C9A84C] font-medium"
                        : "text-restaurant-muted"
                    }`}
                  >
                    <span>{hour.day}</span>
                    {hour.isClosed ? (
                      <Badge
                        variant="destructive"
                        className="bg-red-900/40 text-red-200 border-red-900/50 rounded-sm px-2 py-0 h-5 font-normal"
                      >
                        Closed
                      </Badge>
                    ) : (
                      <span className={isToday ? "text-white" : ""}>
                        {hour.openTime} - {hour.closeTime}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Column 4: Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="font-display text-[#C9A84C] tracking-luxury text-sm uppercase font-semibold mb-8 flex items-center gap-3">
              <span className="w-6 h-px bg-[#C9A84C]" />
              Find Us
            </h4>
            <address className="not-italic space-y-6 text-sm">
              <div className="flex items-start gap-4">
                <MapPin className="text-[#C9A84C] shrink-0 mt-0.5" size={18} />
                <span className="text-restaurant-muted leading-relaxed">
                  {info.address}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-[#C9A84C] shrink-0" size={18} />
                <a
                  href={`tel:${info.phone.replace(/[^0-9+]/g, "")}`}
                  className="text-restaurant-muted hover:text-[#C9A84C] transition-colors"
                >
                  {info.phone}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-[#C9A84C] shrink-0" size={18} />
                <a
                  href={`mailto:${info.email}`}
                  className="text-restaurant-muted hover:text-[#C9A84C] transition-colors"
                >
                  {info.email}
                </a>
              </div>
            </address>
          </motion.div>
        </motion.div>
      </div>

      {/* Very Bottom Bar */}
      <div className="border-t border-[rgba(201,168,76,0.1)] py-6 mt-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-restaurant-faint">
          <p>
            &copy; {new Date().getFullYear()} {info.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="hover:text-[#C9A84C] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[#C9A84C] transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
