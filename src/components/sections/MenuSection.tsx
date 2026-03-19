"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Instagram,
  LayoutGrid,
  List as ListIcon,
  Mail,
  Search,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { urlFor } from "@/sanity/lib/image";
import type {
  SMenuCategory,
  SMenuItem,
  SRestaurantInfo,
  SMenuPageData,
} from "@/types/sanity";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Slider } from "@/components/ui/slider";
import { MenuListCard } from "../shared/MenuListCard";
import { MenuGridCard } from "../shared/MenuGridCard";

// --- Helper Components ---
const VegIcon = () => <span title="Vegetarian">🌿</span>;
const SpicyIcon = () => <span title="Contains Spice">🌶️</span>;
const ChefSpecialIcon = () => <span title="Chef's Special">⭐</span>;

const CustomCheckbox = ({
  checked,
  onChange,
  label,
  count,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  count?: number;
}) => (
  <button
    type="button"
    onClick={onChange}
    className="flex items-center gap-3 cursor-pointer group text-left w-full focus:outline-none focus-visible:ring-1 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#111] rounded-xs"
  >
    <div
      className={`w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 transition-colors ${checked ? "bg-green border-green" : "border-green group-hover:border-green/50"}`}
    >
      {checked && <div className="w-2 h-2 bg-green rounded-sm" />}
    </div>
    <span
      className={`font-body text-sm transition-colors ${checked ? "text-gray-900" : "text-gray-600 group-hover:text-gray-900"}`}
    >
      {label}{" "}
      {count !== undefined && (
        <span className="text-gray-500 ml-1">({count})</span>
      )}
    </span>
  </button>
);

interface MenuSectionProps {
  categories: SMenuCategory[];
  items: SMenuItem[];
  info: SRestaurantInfo;
  chefSpecial: SMenuItem;
  dietaryGuide: SMenuPageData["dietaryGuide"];
  seasonNote: SMenuPageData["seasonNote"];
}

export default function MenuSection({
  categories,
  items,
  info,
  chefSpecial,
  dietaryGuide,
  seasonNote,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number[]>([0, 10000]); // Broader default
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    const savedCarts = JSON.parse(localStorage.getItem("carts") || "[]");
    const ids = savedCarts.map((item: any) => item._id);
    setWishlist(ids);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: items.length };
    items.forEach((item) => {
      const catId = item.category?._id;
      if (catId) {
        counts[catId] = (counts[catId] || 0) + 1;
      }
    });
    return counts;
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchCategory =
        activeCategory === "all" || item.category?._id === activeCategory;
      const matchTags =
        activeTags.length === 0 ||
        activeTags.every((tag) => item.tags?.includes(tag));
      const matchPrice =
        (item.price ?? 0) >= priceRange[0] &&
        (item.price ?? 0) <= priceRange[1];
      const matchSearch =
        (item.name ?? "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description ?? "")
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
      return matchCategory && matchTags && matchPrice && matchSearch;
    });
  }, [items, activeCategory, activeTags, priceRange, searchQuery]);

  const groupedItems = useMemo(() => {
    const groups: Record<
      string,
      { category: SMenuItem["category"]; items: SMenuItem[] }
    > = {};
    filteredItems.forEach((item) => {
      const catId = item.category?._id;
      if (catId) {
        if (!groups[catId]) {
          groups[catId] = { category: item.category, items: [] };
        }
        groups[catId].items.push(item);
      }
    });
    return groups;
  }, [filteredItems]);

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const clearFilters = () => {
    setActiveCategory("all");
    setActiveTags([]);
    setPriceRange([0, 10000]);
    setSearchQuery("");
  };

  const dietTags = [
    { id: "veg", label: "Vegetarian" },
    { id: "spicy", label: "Spicy" },
    { id: "featured", label: "Chef's Special" },
  ];

  const featuredDrinks = items
    .filter((m) => m.category?.name?.toLowerCase().includes("drink"))
    .slice(0, 3);

  console.log(chefSpecial, "chefSpecial");

  return (
    <div className="bg-restaurant-bg">
      {/* SECTION 2: MENU INTRO BAR */}
      <section className="bg-[#111111] border-y border-restaurant-border/20 py-6 sticky top-20 z-40 shadow-xl">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-body font-light text-restaurant-muted text-sm">
            Showing{" "}
            <strong className="text-white">{filteredItems.length}</strong>{" "}
            dishes
          </div>
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-restaurant-muted" />
            <Input
              placeholder="Search dishes, ingredients..."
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

      {/* SECTION 3: FILTER + MENU GRID */}
      <section className="py-12 border-b border-restaurant-border/20 bg-slate-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            <aside className="lg:w-70 shrink-0">
              <div className="lg:sticky lg:top-46 lg:max-h-[calc(100vh-200px)] lg:overflow-y-auto pr-6 pb-8 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#161616]/50 [&::-webkit-scrollbar-thumb]:bg-gold/30 [&::-webkit-scrollbar-thumb]:hover:bg-gold/50 [&::-webkit-scrollbar-thumb]:rounded-full">
                <SectionLabel>Filter By</SectionLabel>
                <div className="mb-8">
                  <h4 className="font-display text-gray-900 text-xl mb-4">
                    Category
                  </h4>
                  <div className="space-y-3">
                    <CustomCheckbox
                      label="All Items"
                      count={items.length}
                      checked={activeCategory === "all"}
                      onChange={() => setActiveCategory("all")}
                    />
                    {categories.map((cat) => (
                      <CustomCheckbox
                        key={cat._id}
                        label={cat.name}
                        count={categoryCounts[cat._id] || 0}
                        checked={activeCategory === cat._id}
                        onChange={() => setActiveCategory(cat._id)}
                      />
                    ))}
                  </div>
                </div>
                <div className="mb-8 border-t border-restaurant-border/20 pt-8">
                  <h4 className="font-display text-gray-900 text-xl mb-4">
                    Dietary
                  </h4>
                  <div className="space-y-3">
                    {dietTags.map((tag) => (
                      <CustomCheckbox
                        key={tag.id}
                        label={tag.label}
                        checked={activeTags.includes(tag.id)}
                        onChange={() => toggleTag(tag.id)}
                      />
                    ))}
                  </div>
                </div>
                <div className="mb-8 border-t border-restaurant-border/20 pt-8">
                  <h4 className="font-display text-gray-900 text-xl mb-6">
                    Price Range
                  </h4>
                  <Slider
                    defaultValue={[0, 10000]}
                    max={10000}
                    step={100}
                    value={priceRange}
                    onValueChange={(val) => setPriceRange(val as number[])}
                    className="mb-4"
                  />
                  <div className="flex justify-between items-center font-body text-xs text-gray-600">
                    <span>৳{priceRange[0].toLocaleString()}</span>
                    <span>৳{priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
                <Button
                  onClick={clearFilters}
                  variant="ghost"
                  className="w-full text-sm font-body uppercase tracking-widest text-gray-900 hover:bg-gray-200 hover:text-gray-900 rounded-none"
                >
                  Clear All Filters
                </Button>
              </div>
            </aside>

            <div className="flex-1 min-w-0">
              <AnimatePresence mode="wait">
                {filteredItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-100 bg-[#111111] border border-restaurant-border/20 text-center p-8">
                    <Search className="w-16 h-16 text-gray-100/20 mb-6" />
                    <h3 className="font-display text-2xl text-white mb-3">
                      No dishes found
                    </h3>
                    <p className="font-body text-restaurant-muted mb-8">
                      Try adjusting your filters.
                    </p>
                    <Button
                      onClick={clearFilters}
                      variant="outline"
                      className="border-gray-900 text-gray-100 hover:bg-gray-900 hover:text-white rounded-none"
                    >
                      Clear Filters
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-16">
                    {Object.values(groupedItems).map(({ category, items }) => (
                      <motion.div
                        key={category._id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                      >
                        <div className="flex items-center gap-4 mb-8">
                          <div className="h-px grow bg-linear-to-r from-transparent to-gray-800" />
                          <h2 className="font-display text-3xl text-gray-900 uppercase tracking-widest px-4">
                            {category.emoji} {category.name}
                          </h2>
                          <div className="h-px grow bg-linear-to-l from-transparent to-gray-800" />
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
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CHEF'S SPECIAL */}
      {chefSpecial && (
        <section className="py-[100px] bg-[#111111] overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="bg-[#161616] border border-gold/10 grid lg:grid-cols-2 relative shadow-2xl">
              <AnimateOnScroll className="relative aspect-square lg:aspect-auto h-full overflow-hidden">
                <Image
                  src={urlFor(chefSpecial.image).width(800).height(600).url()}
                  alt="Chef Special"
                  fill
                  className="object-cover"
                />
              </AnimateOnScroll>
              <AnimateOnScroll className="p-10 md:p-16 flex flex-col justify-center">
                <SectionLabel className="text-white/80">Chef's Recommendation</SectionLabel>

                <h2 className="font-display italic text-4xl lg:text-5xl text-white mb-6">
                  "{chefSpecial.name ?? "Chef Special"}"
                </h2>

                <Badge className="w-fit bg-green text-black rounded-none uppercase tracking-widest font-body font-medium text-xs mb-6 border-none px-4 py-1">
                  Limited Availability
                </Badge>

                <p className="font-body text-gray-300 leading-relaxed mb-8">
                  {chefSpecial.description ??
                    "A seasonal masterpiece from our chef."}
                </p>

                {chefSpecial.tags && (
                  <div className="space-y-1 mb-10 font-body text-sm text-gray-300 uppercase tracking-wider">
                    {chefSpecial.tags?.map((tag) => (
                      <p key={tag}>• {tag}</p>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between mt-auto">
                  <span className="font-display text-4xl text-gray-200">
                    ৳{(chefSpecial.price ?? 0).toLocaleString()}
                  </span>
                  <Link
                    href="/reservation"
                    className="font-body text-white hover:text-gray-200 uppercase tracking-widest text-sm font-medium border-b border-restaurant-muted hover:border-gray-200 transition-colors pb-1"
                  >
                    Book Table →
                  </Link>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 5: DIETARY LEGEND */}
      {dietaryGuide && (
        <section className="py-12 bg-[#0A0A0A] border-y border-restaurant-border/20">
          <div className="container mx-auto px-4 text-center mb-8">
            <h3 className="font-display text-white text-2xl mb-2">
              {dietaryGuide.heading}
            </h3>
            <p className="font-body text-restaurant-muted text-sm">
              {dietaryGuide.subtext}
            </p>
          </div>
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-6 md:gap-12">
              <div className="flex items-center gap-2 font-body text-sm font-light text-[#A09880]">
                <span className="text-lg bg-black/40 px-2 py-1 rounded">
                  <VegIcon />
                </span>
                <span>Vegetarian</span>
              </div>
              <div className="flex items-center gap-2 font-body text-sm font-light text-[#A09880]">
                <span className="text-lg bg-black/40 px-2 py-1 rounded">
                  <SpicyIcon />
                </span>
                <span>Contains Spice</span>
              </div>
              <div className="flex items-center gap-2 font-body text-sm font-light text-[#A09880]">
                <span className="text-lg bg-black/40 px-2 py-1 rounded">
                  <ChefSpecialIcon />
                </span>
                <span>Chef's Special</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 6: WINE & DRINKS TEASER */}
      <section className="py-30 bg-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateOnScroll>
              <SectionLabel>From Our Cellar</SectionLabel>
              <h2 className="font-display text-4xl lg:text-5xl text-slate-900 mb-10">
                "Wine & Cocktails"
              </h2>
              <div className="space-y-6 mb-10">
                {featuredDrinks.map((drink) => (
                  <div
                    key={drink._id}
                    className="group border-b border-restaurant-border/30 pb-4"
                  >
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-display text-xl text-slate-900 group-hover:text-gold transition-colors">
                        {drink.name}
                      </h4>
                      <span className="font-display text-lg text-black font-medium shrink-0">
                        ৳{drink.price.toLocaleString()}
                      </span>
                    </div>
                    <p className="font-body text-sm text-gray-700 w-[85%] truncate">
                      {drink.description}
                    </p>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll className="bg-slate-200 p-10 md:p-14 border border-slate-400/20 relative">
              <span className="absolute -top-6 -left-2 text-6xl opacity-40">
                🍷
              </span>
              <h3 className="font-display italic text-2xl text-slate-900 mb-6">
                Sommelier's Note
              </h3>
              <p className="font-body font-light text-slate-700 leading-relaxed mb-8 text-lg">
                "Our wine list is curated to complement the bold, complex
                flavors of our seasonal menu."
              </p>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* SECTION 7: SEASONAL NOTE */}
      {seasonNote && (
        <section className="py-24 bg-slate-100 border-t border-restaurant-border/20 text-center relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <AnimateOnScroll>
              <h2 className="font-display italic text-4xl md:text-5xl text-slate-900 mb-10 max-w-3xl mx-auto leading-tight">
                "{seasonNote.text}"
              </h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link href={seasonNote.btnLink || "/"}>
                  <Button className="bg-red-500 text-white hover:bg-red-600 rounded-none h-14 px-8 font-body uppercase tracking-widest text-sm transition-all w-full sm:w-auto shadow-xl">
                    {seasonNote.btnText || "Follow Us"}
                  </Button>
                </Link>
              </div>
            </AnimateOnScroll>
          </div>
        </section>
      )}
    </div>
  );
}
