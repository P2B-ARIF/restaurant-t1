'use client';

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { menuData } from "@/data/menu";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";


// Helper components for dietary icons
const VegIcon = () => <span title="Vegetarian">🌿</span>;
const SpicyIcon = () => <span title="Spicy">🌶️</span>;
const ChefSpecialIcon = () => <span title="Chef's Special">⭐</span>;


const FeaturedMenu = () => {
    const [activeTab, setActiveTab] = useState("all");

    const filteredMenu = activeTab === "all"
        ? menuData.slice(0, 6)
        : menuData.filter(item => item.category === activeTab).slice(0, 6);


    return (
        <section id="menu" className="py-[120px] bg-restaurant-surface">
            <div className="container mx-auto px-4">
                <AnimateOnScroll>
                    <SectionHeader
                        label="What We Serve"
                        title="&quot;Signature Dishes&quot;"
                        subtext="Handpicked favorites from our seasonal menu, crafted to perfection."
                    />
                </AnimateOnScroll>

                <AnimateOnScroll>
                    <Tabs defaultValue="all" className="w-full flex flex-col items-center mb-16" onValueChange={setActiveTab}>
                        <TabsList className="bg-transparent border-b border-restaurant-border/30 w-full sm:w-auto h-auto p-0 flex flex-wrap justify-center mb-12">
                            {["all", "starter", "main", "dessert", "drink"].map((cat) => (
                                <TabsTrigger
                                    key={cat}
                                    value={cat}
                                    className="font-body uppercase tracking-widest text-xs px-6 py-4 rounded-none data-[state=active]:bg-gold data-[state=active]:text-[#0A0A0A] text-restaurant-muted hover:text-gold transition-colors"
                                >
                                    {cat === "all" ? "All" : cat + "s"}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </Tabs>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0 },
                            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                        }}
                        key={activeTab} // re-trigger animation on tab change
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredMenu.map((item) => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Card className="bg-[#161616] border-transparent hover:border-gold/20 rounded-none overflow-hidden group hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(201,168,76,0.05)] transition-all duration-500 h-full flex flex-col py-0">
                                        <div className="relative h-60 w-full overflow-hidden">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            />
                                            <div className="absolute top-4 right-4 flex gap-2">
                                                <Badge className="bg-[#0A0A0A]/80 text-gold border-gold/30 rounded-none font-body uppercase tracking-wider text-[10px] backdrop-blur-sm">
                                                    {item.category}
                                                </Badge>
                                            </div>
                                        </div>

                                        <div className="p-6 flex flex-col grow">
                                            <div className="flex justify-between items-start mb-4">
                                                <h3 className="font-display text-2xl text-white mr-4">{item.name}</h3>
                                                <span className="font-display text-xl text-gold shrink-0">৳{item.price}</span>
                                            </div>

                                            <p className="font-body text-sm font-light text-restaurant-muted leading-relaxed line-clamp-2 mb-6 grow">
                                                {item.description}
                                            </p>

                                            <div className="w-full h-px bg-restaurant-border/30 mb-4" />

                                            <div className="flex gap-3">
                                                {item.tags.includes("veg") && <VegIcon />}
                                                {item.tags.includes("spicy") && <SpicyIcon />}
                                                {item.tags.includes("chefs-special") && <ChefSpecialIcon />}
                                                {item.tags.length === 0 && <span className="opacity-0">placeholder</span>}
                                            </div>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    <div className="text-center">
                        <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-black rounded-none h-14 px-10 font-body uppercase tracking-widest text-sm transition-all duration-300">
                            View Full Menu
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </div>
                </AnimateOnScroll>
            </div>
        </section>
    )
}

export default FeaturedMenu