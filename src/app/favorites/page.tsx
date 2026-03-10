'use client'

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { menuData } from "@/data/menu";
import { MenuItem } from "@/types";
import { motion } from "framer-motion";
import { Heart, LayoutGrid, ListIcon, Search } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

// --- Helper Components ---
const VegIcon = () => <span title="Vegetarian">🌿</span>;
const SpicyIcon = () => <span title="Contains Spice">🌶️</span>;
const ChefSpecialIcon = () => <span title="Chef's Special">⭐</span>;
const NewIcon = () => <span title="New Item">🆕</span>;


const Favorites = () => {
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [favorites, setFavorites] = useState<string[]>([]);
    const [searchQuery, setSearchQuery] = useState("");

    // Group filtered items by category for display
    const groupedItems = useMemo(() => {
        const groups: Record<string, MenuItem[]> = {};
        menuData.forEach(item => {
            if (!groups[item.category]) groups[item.category] = [];
            groups[item.category].push(item);
        });
        // Order categories
        const orderedGroups: Record<string, MenuItem[]> = {};
        ["starter", "main", "dessert", "drink"].forEach(cat => {
            if (groups[cat]) orderedGroups[cat] = groups[cat];
        });
        return orderedGroups;
    }, [menuData]);


    const toggleFavorite = (id: string) => {
        setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
    };





    return (
        <div className="bg-restaurant-bg min-h-screen pt-20">

            {/* SECTION 1: PAGE HERO */}
            <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src={"/images/chris-liverani-oCsaxvGCehM-unsplash.jpg"}
                        alt="Menu Cover"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/40" />
                </div>

                <div className="relative z-10 text-center px-4 mt-12 flex flex-col items-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <SectionLabel>Favorites</SectionLabel>
                        <h1 className="font-display italic text-5xl md:text-6xl lg:text-7xl text-white mt-4 mb-8">
                            Your Favorite Dishes
                        </h1>

                    </motion.div>
                </div>
            </section>

            <section className="bg-[#111111] border-y border-restaurant-border/20 py-6 sticky top-20 z-40 shadow-xl">
                <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="font-body font-light text-restaurant-muted text-sm">
                        Showing <strong className="text-white">{menuData.length}</strong> dishes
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

            <section className="py-12 border-b border-restaurant-border/20">
                <div className="container mx-auto px-4">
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
                                    {items?.map((item) => (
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
                </div>
            </section>
        </div>
    )
}

export default Favorites