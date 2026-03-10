"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, Instagram, LayoutGrid, List as ListIcon, Mail, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { galleryData } from "@/data/gallery";
import { menuData } from "@/data/menu";
import { MenuItem } from "@/types";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Slider } from "@/components/ui/slider";

// --- Helper Components ---
const VegIcon = () => <span title="Vegetarian">🌿</span>;
const SpicyIcon = () => <span title="Contains Spice">🌶️</span>;
const ChefSpecialIcon = () => <span title="Chef's Special">⭐</span>;
const NewIcon = () => <span title="New Item">🆕</span>;

// Checkboxes for Sidebar
const CustomCheckbox = ({ checked, onChange, label, count }: { checked: boolean, onChange: () => void, label: string, count?: number }) => (
  <button type="button" onClick={onChange} className="flex items-center gap-3 cursor-pointer group text-left w-full focus:outline-none focus-visible:ring-1 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#111] rounded-xs">
    <div className={`w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 transition-colors ${checked ? 'bg-gold border-gold' : 'border-restaurant-border group-hover:border-gold/50'}`}>
      {checked && <div className="w-2 h-2 bg-[#0A0A0A] rounded-sm" />}
    </div>
    <span className={`font-body text-sm transition-colors ${checked ? 'text-white' : 'text-restaurant-muted group-hover:text-gold/80'}`}>
      {label} {count !== undefined && <span className="text-restaurant-faint ml-1">({count})</span>}
    </span>
  </button>
);

export default function MenuSection() {
  // State Management
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number[]>([800, 4500]);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [favorites, setFavorites] = useState<string[]>([]);

  // Count items per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: menuData.length };
    menuData.forEach(item => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filter Logic
  const filteredItems = useMemo(() => {
    return menuData.filter(item => {
      const matchCategory = activeCategory === "all" || item.category === activeCategory;
      const matchTags = activeTags.length === 0 || activeTags.every(tag => item.tags.includes(tag as any));
      const matchPrice = item.price >= priceRange[0] && item.price <= priceRange[1];
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCategory && matchTags && matchPrice && matchSearch;
    });
  }, [activeCategory, activeTags, priceRange, searchQuery]);

  // Group filtered items by category for display
  const groupedItems = useMemo(() => {
    const groups: Record<string, MenuItem[]> = {};
    filteredItems.forEach(item => {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    });
    // Order categories
    const orderedGroups: Record<string, MenuItem[]> = {};
    ["starter", "main", "dessert", "drink"].forEach(cat => {
      if (groups[cat]) orderedGroups[cat] = groups[cat];
    });
    return orderedGroups;
  }, [filteredItems]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const toggleTag = (tag: string) => {
    setActiveTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const clearFilters = () => {
    setActiveCategory("all");
    setActiveTags([]);
    setPriceRange([800, 4500]);
    setSearchQuery("");
  };

  const categories = [
    { id: "all", label: "All Items" },
    { id: "starter", label: "Starters" },
    { id: "main", label: "Main Course" },
    { id: "dessert", label: "Desserts" },
    { id: "drink", label: "Drinks" }
  ];

  const dietTags = [
    { id: "veg", label: "Vegetarian" },
    { id: "spicy", label: "Spicy" },
    { id: "chefs-special", label: "Chef's Special" },
    { id: "new", label: "New Items" }
  ];

  // Specific highlighted drink items for Section 6
  const featuredDrinks = menuData.filter(m => m.category === 'drink').slice(0, 3);
  // Highlighted Chef Special for Section 4
  const chefSpecialItem = menuData.find(m => m.name.includes("Duck")) || menuData.find(m => m.tags.includes("chefs-special"));

  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">

      {/* SECTION 1: PAGE HERO */}
      <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={galleryData[5]?.url || "/images/chris-liverani-oCsaxvGCehM-unsplash.jpg"}
            alt="Menu Cover"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/40" />
        </div>

        <div className="relative z-10 text-center px-4 mt-12 flex flex-col items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <SectionLabel>Our Menu</SectionLabel>
            <h1 className="font-display italic text-5xl md:text-6xl lg:text-7xl text-white mt-4 mb-8">
              "Crafted With Passion,<br />Served With Pride"
            </h1>
            <Badge className="bg-gold/10 text-gold border-gold/30 rounded-none px-6 py-2 uppercase tracking-widest font-body font-normal text-xs backdrop-blur-md">
              Seasonal Menu · Spring 2025
            </Badge>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: MENU INTRO BAR */}
      <section className="bg-[#111111] border-y border-restaurant-border/20 py-6 sticky top-20 z-40 shadow-xl">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-body font-light text-restaurant-muted text-sm">
            Showing <strong className="text-white">{filteredItems.length}</strong> dishes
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
      <section className="py-12 border-b border-restaurant-border/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 lg:h-[calc(100vh-240px)]">

            {/* Sidebar Filters */}
            <aside className="lg:w-[280px] shrink-0">
              <div
                className="lg:h-full overflow-y-auto pr-6 pb-8 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#161616]/50 [&::-webkit-scrollbar-thumb]:bg-gold/30 [&::-webkit-scrollbar-thumb]:hover:bg-gold/50 [&::-webkit-scrollbar-thumb]:rounded-full"
                data-lenis-prevent="true"
              >
                <SectionLabel>Filter By</SectionLabel>

                {/* Categories */}
                <div className="mb-8">
                  <h4 className="font-display text-white text-xl mb-4">Category</h4>
                  <div className="space-y-3">
                    {categories.map(cat => (
                      <CustomCheckbox
                        key={cat.id}
                        label={cat.label}
                        count={categoryCounts[cat.id] || 0}
                        checked={activeCategory === cat.id}
                        onChange={() => setActiveCategory(cat.id)}
                      />
                    ))}
                  </div>
                </div>

                {/* Dietary Tags */}
                <div className="mb-8 border-t border-restaurant-border/20 pt-8">
                  <h4 className="font-display text-white text-xl mb-4">Dietary & Specials</h4>
                  <div className="space-y-3">
                    {dietTags.map(tag => (
                      <CustomCheckbox
                        key={tag.id}
                        label={tag.label}
                        checked={activeTags.includes(tag.id)}
                        onChange={() => toggleTag(tag.id)}
                      />
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-8 border-t border-restaurant-border/20 pt-8">
                  <h4 className="font-display text-white text-xl mb-6">Price Range</h4>
                  <Slider
                    defaultValue={[800, 4500]}
                    max={5000}
                    min={500}
                    step={100}
                    value={priceRange}
                    onValueChange={(val: number | readonly number[]) => setPriceRange(val as number[])}
                    className="mb-4"
                  />
                  <div className="flex justify-between items-center font-body text-xs text-restaurant-muted">
                    <span>BDT {priceRange[0].toLocaleString()}</span>
                    <span>BDT {priceRange[1].toLocaleString()}</span>
                  </div>
                </div>

                <Button
                  onClick={clearFilters}
                  variant="ghost"
                  className="w-full text-sm font-body uppercase tracking-widest text-gold hover:bg-gold/10 hover:text-gold rounded-none"
                >
                  Clear All Filters
                </Button>
              </div>
            </aside>

            {/* Menu Content Area */}
            <div
              className="flex-1 min-w-0 lg:h-full overflow-y-auto lg:pr-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#161616]/50 [&::-webkit-scrollbar-thumb]:bg-gold/30 [&::-webkit-scrollbar-thumb]:hover:bg-gold/50 [&::-webkit-scrollbar-thumb]:rounded-full"
              data-lenis-prevent="true"
            >
              <AnimatePresence mode="wait">
                {filteredItems.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-[400px] bg-[#111111] border border-restaurant-border/20 text-center p-8"
                  >
                    <Search className="w-16 h-16 text-gold/20 mb-6" />
                    <h3 className="font-display text-2xl text-white mb-3">No dishes found</h3>
                    <p className="font-body text-restaurant-muted mb-8">Try adjusting your filters or search query.</p>
                    <Button onClick={clearFilters} variant="outline" className="border-gold text-gold hover:bg-gold hover:text-black rounded-none">
                      Clear Filters
                    </Button>
                  </motion.div>
                ) : (
                  <div className="space-y-16">
                    {Object.entries(groupedItems).map(([category, items]) => (
                      <motion.div
                        key={category}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                      >
                        {/* Category Header */}
                        <div className="flex items-center gap-4 mb-8">
                          <div className="h-px grow bg-linear-to-r from-transparent to-gold" />
                          <h2 className="font-display text-3xl text-gold uppercase tracking-widest px-4">
                            {category}s
                          </h2>
                          <div className="h-px grow bg-linear-to-l from-transparent to-gold" />
                        </div>

                        {/* Grid/List Rendering */}
                        <div className={
                          viewMode === "grid"
                            ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                            : "space-y-4"
                        }>
                          {items.map((item) => (
                            viewMode === "grid" ? (
                              // GRID VIEW CARD
                              <Card key={item.id} className="bg-[#161616] py-0 border-transparent hover:border-gold/30 rounded-none overflow-hidden group hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(201,168,76,0.1)] transition-all duration-300 flex flex-col h-[480px]">
                                <div className="relative h-52 w-full overflow-hidden shrink-0">
                                  <Image src={item.image} alt={item.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                                  <div className="absolute top-3 left-3 flex gap-2">
                                    {item.tags.includes("new") && <Badge className="bg-white text-black rounded-none uppercase text-[10px] px-2 py-0 h-5">NEW</Badge>}
                                  </div>
                                  <div className="absolute top-3 right-3 flex gap-2">
                                    {item.tags.includes("popular") && <Badge className="bg-gold text-black rounded-none uppercase text-[10px] px-2 py-0 h-5 border-none">Popular</Badge>}
                                  </div>
                                </div>
                                <div className="p-5 flex flex-col grow">
                                  <div className="flex justify-between items-start mb-3">
                                    <div className="flex gap-2 flex-wrap">
                                      {item.tags.filter(t => t === 'veg' || t === 'spicy').map(tag => (
                                        <Badge key={tag} variant="outline" className="border-restaurant-border text-restaurant-muted bg-transparent uppercase text-[9px] px-1.5 py-0 h-4 rounded-none">
                                          {tag}
                                        </Badge>
                                      ))}
                                    </div>
                                    <span className="font-display text-xl text-gold shrink-0">BDT {item.price.toLocaleString()}</span>
                                  </div>
                                  <h3 className="font-display text-xl text-white mb-2 line-clamp-1">{item.name}</h3>
                                  <p className="font-body text-sm font-light text-[#A09880] leading-relaxed line-clamp-2 mb-4 grow">{item.description}</p>
                                  <div className="w-full h-px bg-restaurant-border/30 mb-4" />
                                  <div className="flex justify-between items-center">
                                    <div className="flex gap-3 text-lg bg-black/20 px-2 py-1 rounded">
                                      {item.tags.includes("veg") && <VegIcon />}
                                      {item.tags.includes("spicy") && <SpicyIcon />}
                                      {item.tags.includes("chefs-special") && <ChefSpecialIcon />}
                                      {item.tags.length === 0 && <span className="opacity-0 w-4 h-4"></span>}
                                    </div>
                                    <button
                                      onClick={() => toggleFavorite(item.id)}
                                      className="text-restaurant-muted hover:text-gold transition-colors focus:outline-none"
                                    >
                                      <Heart className={`w-5 h-5 ${favorites.includes(item.id) ? 'fill-gold text-gold' : ''}`} />
                                    </button>
                                  </div>
                                </div>
                              </Card>
                            ) : (
                              // LIST VIEW CARD
                              <Card key={item.id} className="bg-[#161616] py-0 border-transparent hover:border-gold/30 rounded-none overflow-hidden group hover:translate-x-2 transition-all duration-300 flex flex-row h-32 items-center pr-6">
                                <div className="relative h-full w-32 shrink-0 overflow-hidden">
                                  <Image src={item.image} alt={item.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                                </div>
                                <div className="p-4 flex flex-col justify-center grow min-w-0 pr-6">
                                  <h3 className="font-display text-xl text-white mb-1 truncate">{item.name}</h3>
                                  <p className="font-body text-sm font-light text-[#A09880] truncate">{item.description}</p>
                                </div>
                                <div className="flex items-center gap-6 shrink-0">
                                  <div className="hidden sm:flex gap-2">
                                    {item.tags.filter(t => t !== "popular" && t !== "new").map(tag => (
                                      <Badge key={tag} variant="outline" className="border-restaurant-border text-restaurant-muted bg-transparent uppercase text-[10px] rounded-none px-2">
                                        {tag}
                                      </Badge>
                                    ))}
                                  </div>
                                  <span className="font-display text-xl text-gold w-24 text-right">BDT {item.price.toLocaleString()}</span>
                                  <button onClick={() => toggleFavorite(item.id)} className="text-restaurant-muted hover:text-gold transition-colors">
                                    <Heart className={`w-5 h-5 ${favorites.includes(item.id) ? 'fill-gold text-gold' : ''}`} />
                                  </button>
                                </div>
                              </Card>
                            )
                          ))}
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

      {/* SECTION 4: CHEF'S SPECIAL SPOTLIGHT */}
      {chefSpecialItem && (
        <section className="py-[100px] bg-[#111111] overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="bg-[#161616] border border-gold/10 grid lg:grid-cols-2 relative shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 border-t border-r border-gold/30 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 border-b border-l border-gold/30 pointer-events-none" />

              <AnimateOnScroll className="relative aspect-square lg:aspect-auto h-full overflow-hidden">
                <Image src={chefSpecialItem.image} alt="Chef Special" fill className="object-cover" />
              </AnimateOnScroll>

              <AnimateOnScroll className="p-10 md:p-16 flex flex-col justify-center">
                <SectionLabel>Chef's Recommendation</SectionLabel>
                <h2 className="font-display italic text-4xl lg:text-5xl text-white mb-6">"{chefSpecialItem.name}"</h2>
                <Badge className="w-fit bg-gold text-black rounded-none uppercase tracking-widest font-body font-medium text-xs mb-6 border-none px-4 py-1">
                  Limited Availability
                </Badge>

                <p className="font-body text-[#A09880] leading-relaxed mb-8">
                  {chefSpecialItem.description} This dish represents the pinnacle of our seasonal offerings, sourcing the finest ingredients at their absolute peak of flavor.
                </p>

                <div className="space-y-1 mb-10 font-body text-sm text-restaurant-faint uppercase tracking-wider">
                  <p>• Handpicked seasonal herbs</p>
                  <p>• 12-hour preparation process</p>
                  <p>• Best paired with Pinot Noir</p>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <span className="font-display text-4xl text-gold">BDT {chefSpecialItem.price.toLocaleString()}</span>
                  <Link href="#reserve" className="font-body text-white hover:text-gold uppercase tracking-widest text-sm font-medium border-b border-restaurant-muted hover:border-gold transition-colors pb-1">
                    Book Table to Try This →
                  </Link>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 5: DIETARY LEGEND */}
      <section className="py-12 bg-[#0A0A0A] border-y border-restaurant-border/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {[
              { icon: VegIcon, label: "Vegetarian" },
              { icon: SpicyIcon, label: "Contains Spice" },
              { icon: ChefSpecialIcon, label: "Chef's Special" },
              { icon: NewIcon, label: "New Item" },
              { icon: () => "🍷", label: "Wine Pairing Available" }
            ].map((legend, i) => (
              <div key={i} className="flex items-center gap-2 font-body text-sm font-light text-[#A09880]">
                <span className="text-lg bg-black/40 px-2 py-1 rounded"><legend.icon /></span>
                <span>{legend.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: WINE & DRINKS TEASER */}
      <section className="py-[120px] bg-[#111111]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateOnScroll>
              <SectionLabel>From Our Cellar</SectionLabel>
              <h2 className="font-display text-4xl lg:text-5xl text-white mb-10">
                "Wine & Cocktails"
              </h2>

              <div className="space-y-6 mb-10">
                {featuredDrinks.map((drink, i) => (
                  <div key={drink.id} className="group border-b border-restaurant-border/30 pb-4">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-display text-xl text-white group-hover:text-gold transition-colors">{drink.name}</h4>
                      <span className="font-display text-lg text-gold shrink-0">BDT {drink.price.toLocaleString()}</span>
                    </div>
                    <p className="font-body text-sm text-[#A09880] w-[85%] truncate">{drink.description}</p>
                  </div>
                ))}
              </div>

              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="font-body text-gold uppercase tracking-widest text-sm font-medium hover:underline hover:underline-offset-4 transition-all group inline-flex items-center">
                View Full Drinks List
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </button>
            </AnimateOnScroll>

            <AnimateOnScroll className="bg-[#161616] p-10 md:p-14 border border-restaurant-border/20 relative">
              <span className="absolute -top-6 -left-2 text-6xl opacity-20">🍷</span>
              <h3 className="font-display italic text-2xl text-gold mb-6">Sommelier's Note</h3>
              <p className="font-body font-light text-restaurant-muted leading-relaxed mb-8 text-lg">
                "Our wine list is curated to complement the bold, complex flavors of our seasonal menu. We house over 500 rare vintages sourced directly from the finest vineyards across France, Italy, and the New World. Don't hesitate to ask for a tailored pairing experience."
              </p>
              <div className="font-display uppercase tracking-widest text-sm text-white/50">
                — Sarah Chen, Head Sommelier
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* SECTION 7: SEASONAL NOTE CTA */}
      <section className="py-24 bg-restaurant-bg border-t border-restaurant-border/20 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[400px] bg-gold opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <AnimateOnScroll>
            <h2 className="font-display italic text-4xl md:text-5xl text-white mb-10 max-w-3xl mx-auto leading-tight">
              "Our menu changes every season. Follow us to stay updated with culinary innovations."
            </h2>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button className="bg-gold text-[#0A0A0A] hover:bg-gold-light rounded-none h-14 px-8 font-body uppercase tracking-widest text-sm transition-all w-full sm:w-auto shadow-xl">
                <Instagram className="mr-2 w-5 h-5" />
                Follow on Instagram
              </Button>
              <Button variant="outline" className="border-gold text-gold hover:bg-gold/10 hover:text-gold rounded-none h-14 px-8 font-body uppercase tracking-widest text-sm transition-all w-full sm:w-auto bg-[#0A0A0A]">
                <Mail className="mr-2 w-5 h-5" />
                Subscribe to Updates
              </Button>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

    </div>
  );
}
