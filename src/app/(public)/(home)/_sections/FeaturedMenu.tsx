"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import type { SMenuItem } from "@/types/sanity";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { MenuGridCard } from "@/components/shared/MenuGridCard";

interface FeaturedMenuProps {
  data: {
    label: string;
    heading: string;
    subtext: string;
    featuredItems: SMenuItem[];
  };
}

// Helper components for dietary icons
const VegIcon = () => <span title="Vegetarian">🌿</span>;
const SpicyIcon = () => <span title="Spicy">🌶️</span>;
const ChefSpecialIcon = () => <span title="Chef's Special">⭐</span>;

const FeaturedMenu = ({ data }: FeaturedMenuProps) => {
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    const savedCarts = JSON.parse(localStorage.getItem("carts") || "[]");
    const ids = savedCarts.map((item: any) => item._id);
    setWishlist(ids);
  }, []);

  //   const toggleWishlist = (item: SMenuItem) => {
  //     let currentCarts = JSON.parse(localStorage.getItem("carts") || "[]");
  //     const isExist = currentCarts.find((i: any) => i._id === item._id);

  //     if (isExist) {
  //       currentCarts = currentCarts.filter((i: any) => i._id !== item._id);
  //       toast.error(`${item.name} removed from favorites`);
  //     } else {
  //       currentCarts.push(item);
  //       toast.success(`${item.name} added to favorites!`);
  //     }

  //     localStorage.setItem("carts", JSON.stringify(currentCarts));
  //     setWishlist(currentCarts.map((i: any) => i._id));
  //   };

  return (
    <section id="menu" className="py-[120px] bg-restaurant-surface">
      <div className="container mx-auto px-4">
        <AnimateOnScroll>
          <SectionHeader
            label={data.label}
            title={data.heading}
            subtext={data.subtext}
          />
        </AnimateOnScroll>

        <AnimateOnScroll>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
            }}
          >
            <AnimatePresence mode="popLayout">
              {data.featuredItems.map((item) => (
                <motion.div
                  key={item._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <MenuGridCard
                    item={item}
                    wishlist={wishlist}
                    setWishlist={setWishlist}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="text-center">
            <Link href="/menu">
              <div className="inline-flex items-center border border-gold text-gold hover:bg-gold hover:text-black py-4 px-10 font-body uppercase tracking-widest text-sm transition-all duration-300 cursor-pointer">
                View Full Menu
                <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </Link>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default FeaturedMenu;
