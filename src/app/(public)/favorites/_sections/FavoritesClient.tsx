"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { SMenuItem, SMenuCategory } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  LayoutGrid,
  ListIcon,
  Search,
  Star,
  Flame,
  Leaf,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import { useMemo, useState, useEffect } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MenuGridCard } from "@/components/shared/MenuGridCard";
import { MenuListCard } from "@/components/shared/MenuListCard";

interface FavoritesClientProps {
  initialItems: SMenuItem[];
  categories: SMenuCategory[];
}

export default function FavoritesClient({
  initialItems,
  categories,
}: FavoritesClientProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  const [wishlist, setWishlist] = useState<string[]>([]);

  //   const [favorites, setFavorites] = useState<string[]>([]);
  // Initialize favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("carts");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const ids = parsed.map((item: any) =>
          typeof item === "string" ? item : item._id,
        );
        setWishlist(ids);
      } catch (e) {
        console.error("Failed to parse favorites", e);
      }
    }
    setIsLoaded(true);
  }, []);

  //   const toggleFavorite = (item: SMenuItem) => {
  //     let currentFavorites = [...favorites];
  //     const id = item._id;

  //     if (currentFavorites.includes(id)) {
  //       currentFavorites = currentFavorites.filter((f) => f !== id);
  //       toast.error(`${item.name} removed from favorites`);
  //     } else {
  //       currentFavorites.push(id);
  //       toast.success(`${item.name} added to favorites!`);
  //     }

  //     setFavorites(currentFavorites);
  //     const fullItemsToSave = initialItems.filter((i) =>
  //       currentFavorites.includes(i._id),
  //     );
  //     localStorage.setItem("carts", JSON.stringify(fullItemsToSave));
  //     window.dispatchEvent(new Event("wishlist-updated"));
  //   };

  const favoriteItems = useMemo(() => {
    if (!isLoaded) return [];
    return initialItems.filter((item) => wishlist.includes(item._id));
  }, [initialItems, wishlist, isLoaded]);

  const filteredItems = useMemo(() => {
    return favoriteItems.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [favoriteItems, searchQuery]);

  const groupedItems = useMemo(() => {
    const groups: Record<string, SMenuItem[]> = {};
    filteredItems.forEach((item) => {
      const catTitle = item.category?.name || "Other";
      if (!groups[catTitle]) groups[catTitle] = [];
      groups[catTitle].push(item);
    });
    return groups;
  }, [filteredItems]);

  if (!isLoaded) return null;

  return (
    <>
      <section className="bg-[#111111] border-y border-restaurant-border/20 py-6 sticky top-20 z-40 shadow-xl">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-body font-light text-restaurant-muted text-sm">
            You have{" "}
            <strong className="text-white">{filteredItems.length}</strong>{" "}
            favorite dishes
          </div>

          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-restaurant-muted" />
            <Input
              placeholder="Search in favorites..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#161616] border-restaurant-border/50 text-white pl-11 h-12 focus-visible:ring-gold focus-visible:ring-1 focus-visible:ring-offset-0 rounded-none placeholder:text-restaurant-faint"
            />
          </div>

          <div className="flex gap-2 bg-[#161616] p-1 border border-restaurant-border/50">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 transition-colors ${viewMode === "grid" ? "bg-gold text-black" : "text-restaurant-muted hover:text-white"}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 transition-colors ${viewMode === "list" ? "bg-gold text-black" : "text-restaurant-muted hover:text-white"}`}
            >
              <ListIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 border-b border-restaurant-border/20 min-h-[400px]">
        <div className="container mx-auto px-4">
          {favoriteItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <Heart className="w-16 h-16 text-restaurant-faint mb-6 opacity-20" />
              <h2 className="font-display text-2xl text-white mb-2">
                Your favorites list is empty
              </h2>
              <p className="font-body text-restaurant-muted mb-8">
                Start exploring our menu and mark your favorite dishes!
              </p>
              <Link href="/menu">
                <Button className="bg-gold text-black rounded-none px-8 py-6">
                  Browse Menu <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-20 text-restaurant-muted">
              No favorite dishes match your search.
            </div>
          ) : (
            <div className="space-y-16">
              {Object.entries(groupedItems).map(([category, items]) => (
                <div key={category}>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="h-px grow bg-linear-to-r from-transparent to-gold" />
                    <h2 className="font-display text-3xl text-gold uppercase tracking-widest px-4 text-center">
                      {category}
                    </h2>
                    <div className="h-px grow bg-linear-to-l from-transparent to-gold" />
                  </div>

                  <div
                    className={
                      viewMode === "grid"
                        ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                        : "space-y-4"
                    }
                  >
                    {items.map((item) =>
                      viewMode === "grid" ? (
                        <MenuGridCard
                          key={item._id}
                          item={item}
                          wishlist={wishlist}
                          setWishlist={setWishlist}
                        />
                      ) : (
                        <MenuListCard
                          key={item._id}
                          item={item}
                          wishlist={wishlist}
                          setWishlist={setWishlist}
                        />
                      ),
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
