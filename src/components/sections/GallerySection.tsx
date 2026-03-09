"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { Plus, ChevronLeft, ChevronRight, Heart, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { galleryData } from "@/data/gallery";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredImages = activeTab === "all" 
    ? galleryData 
    : galleryData.filter(img => img.category === activeTab);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % filteredImages.length);
  }, [filteredImages.length]);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  }, [filteredImages.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, nextImage, prevImage]);

  const currentImgData = filteredImages[currentIndex];

  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">
      
      {/* SECTION 1: HERO */}
      <section className="relative h-[50vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={galleryData[0]?.url || "/placeholder.jpg"}
            alt="Gallery"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/40" />
        </div>
        
        <div className="relative z-10 text-center px-4 mt-12 flex flex-col items-center">
          <AnimateOnScroll>
            <SectionLabel>Gallery</SectionLabel>
            <h1 className="font-display italic text-5xl md:text-6xl lg:text-7xl text-white mt-4 mb-6 drop-shadow-lg max-w-3xl mx-auto">
              "A Visual Journey Through<br />La Maison"
            </h1>
          </AnimateOnScroll>
        </div>
      </section>

      {/* SECTION 2: FILTER TABS + MASONRY GRID */}
      <section className="py-[100px] min-h-screen">
        <div className="container mx-auto px-4">
          
          <AnimateOnScroll className="flex flex-col items-center mb-16">
            <Tabs defaultValue="all" className="w-full flex justify-center" onValueChange={setActiveTab}>
              <TabsList className="bg-transparent border-b border-restaurant-border/30 w-full sm:w-auto h-auto p-0 flex flex-wrap justify-center">
                {["all", "food", "ambiance", "team"].map((cat) => (
                  <TabsTrigger 
                    key={cat} 
                    value={cat}
                    className="font-body uppercase tracking-widest text-xs px-6 py-4 rounded-none data-[state=active]:bg-gold data-[state=active]:text-[#0A0A0A] text-restaurant-muted hover:text-gold transition-colors"
                  >
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </AnimateOnScroll>

          {/* Masonry Grid Setup */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4 max-w-7xl mx-auto" style={{ columnFill: 'balance' }}>
            <AnimatePresence mode="popLayout">
              {filteredImages.map((img, i) => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="relative break-inside-avoid rounded-sm overflow-hidden group cursor-pointer"
                  onClick={() => openLightbox(i)}
                >
                  {/* The height is let natural to preserve aspect ratio, but we add a min-h to prevent layout jumps */}
                  <div className="relative w-full" style={{ paddingBottom: img.span === 'tall' ? '150%' : img.span === 'wide' ? '66%' : '100%' }}>
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-[#0a0a0a]/0 group-hover:bg-[#0a0a0a]/50 transition-colors duration-500 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 z-10">
                    <div className="w-12 h-12 rounded-full border border-gold bg-black/40 flex items-center justify-center transform scale-50 group-hover:scale-100 transition-all duration-500 delay-100 shadow-[0_0_15px_rgba(201,168,76,0.5)]">
                      <Plus className="text-gold w-5 h-5" />
                    </div>
                    <span className="font-body text-gold uppercase tracking-widest text-xs mt-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-150">
                      {img.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox Dialog */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-[100vw] h-[100dvh] max-h-[100dvh] bg-[#050505]/95 backdrop-blur-xl border-none p-0 flex flex-col rounded-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 mt-0 sm:mt-0 xl:mt-0 lg:mt-0">
          <DialogTitle className="sr-only">Image Gallery Full View</DialogTitle>
          <DialogDescription className="sr-only">Detailed view of the selected photo.</DialogDescription>
          
          <div className="relative flex-grow flex items-center justify-center p-4 lg:p-12 w-full h-full">
            {currentImgData && (
              <>
                <div className="relative w-full h-full max-h-[85vh] max-w-[85vw] mx-auto flex items-center justify-center">
                  <Image
                    key={currentIndex}
                    src={currentImgData.url}
                    alt={currentImgData.alt}
                    fill
                    className="object-contain animate-in fade-in duration-500"
                    sizes="100vw"
                  />
                </div>
                
                {/* Navigation Buttons */}
                <button 
                  onClick={(e) => { e.stopPropagation(); prevImage(); }}
                  className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 border border-restaurant-border/50 text-white flex items-center justify-center hover:bg-gold hover:text-black hover:border-gold transition-colors z-50 group"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); nextImage(); }}
                  className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 border border-restaurant-border/50 text-white flex items-center justify-center hover:bg-gold hover:text-black hover:border-gold transition-colors z-50 group"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Footer Info */}
                <div className="absolute bottom-4 lg:bottom-8 left-4 lg:left-8 right-4 lg:right-8 flex flex-col md:flex-row justify-between items-center gap-4 z-50 pointer-events-none">
                  <div className="flex items-center gap-4">
                    <Badge variant="outline" className="bg-black/50 border-gold/30 text-gold font-body uppercase tracking-wider text-xs">
                      {currentImgData.category}
                    </Badge>
                    <p className="font-body text-white font-light text-sm md:text-base tracking-wide drop-shadow-md">
                      {currentImgData.alt}
                    </p>
                  </div>
                  <div className="font-display italic text-restaurant-muted text-lg tracking-widest bg-black/50 px-4 py-1 rounded-full border border-restaurant-border/30">
                    <span className="text-white">{currentIndex + 1}</span> / {filteredImages.length}
                  </div>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* SECTION 3: INSTAGRAM FEED TEASER */}
      <section className="py-[100px] bg-[#111111] overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <AnimateOnScroll className="text-center mb-12">
            <h2 className="font-display italic text-4xl lg:text-5xl text-gold mb-4 hover:scale-105 transition-transform cursor-pointer w-fit mx-auto">
              @lamaison.dhaka
            </h2>
            <p className="font-body font-light text-restaurant-muted text-lg">
              Follow our daily story
            </p>
          </AnimateOnScroll>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-1 md:gap-4 mb-16">
            {galleryData.slice(0, 6).map((img, i) => (
              <AnimateOnScroll key={`ig-${i}`} delay={i * 0.1}>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="block relative aspect-square group overflow-hidden bg-[#0A0A0A]">
                  <Image 
                    src={img.url} 
                    alt="Instagram Post" 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                    <Heart className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300 drop-shadow-lg" />
                  </div>
                </a>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="flex justify-center">
            <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-black rounded-none h-14 px-8 font-body uppercase tracking-widest text-sm w-fit transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,168,76,0.3)] gap-3 flex items-center">
              <Instagram className="w-4 h-4" /> Go to Instagram
            </Button>
          </AnimateOnScroll>
        </div>
      </section>

      {/* SECTION 4: PHOTO CTA */}
      <section className="py-[100px] bg-gold/5 border-t border-gold/10 text-center relative overflow-hidden">
        <div className="absolute -left-10 -bottom-10 opacity-[0.03] text-gold pointer-events-none">
          <Instagram className="w-96 h-96" />
        </div>
        <AnimateOnScroll className="relative z-10 container mx-auto px-4">
          <p className="font-body font-light text-restaurant-muted text-xl lg:text-3xl mb-4 tracking-wide">
            "Dine with us and share your experience"
          </p>
          <div className="font-display italic text-gold text-4xl lg:text-6xl drop-shadow-md">
            #LaMaisonDhaka
          </div>
        </AnimateOnScroll>
      </section>

    </div>
  );
}
