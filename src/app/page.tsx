"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, CalendarDays, Plus, Star, MapPin, Instagram } from "lucide-react";

import { restaurantData } from "@/data/restaurant";
import { menuData } from "@/data/menu";
import { galleryData } from "@/data/gallery";
import { teamData } from "@/data/team";
import { testimonialsData } from "@/data/testimonials";

import HoursAndFindUs from "@/components/sections/HoursAndFindUs";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

// Helper components for dietary icons
const VegIcon = () => <span title="Vegetarian">🌿</span>;
const SpicyIcon = () => <span title="Spicy">🌶️</span>;
const ChefSpecialIcon = () => <span title="Chef's Special">⭐</span>;

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");

  // Parallax for Hero
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 300]);

  // Parallax for Chef Quote
  const quoteRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: quoteRef,
    offset: ["start end", "end start"]
  });
  const quoteBgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const filteredMenu = activeTab === "all"
    ? menuData.slice(0, 6)
    : menuData.filter(item => item.category === activeTab).slice(0, 6);

  return (
    <div className="bg-restaurant-bg min-h-screen relative overflow-hidden">

      {/* SECTION 1: HERO */}
      <section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0 w-full h-[120%] -top-[10%]">
          <Image
            src="/images/hero.jpg" // Note: Fallback below since image may not exist
            alt="La Maison Interior"
            fill
            className="object-cover"
            priority
            onError={(e) => {
              // Fallback to absolute URL if local image is missing
              e.currentTarget.srcset = restaurantData.heroImage;
            }}
          />
        </motion.div>

        {/* Overlay */}
        <div className="absolute inset-0 z-10" style={{ background: "linear-gradient(to bottom, rgba(10,10,10,0.45) 0%, rgba(10,10,10,0.65) 50%, rgba(10,10,10,1) 100%)" }} />

        {/* Content */}
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-20">

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-gold" />
            <div className="w-12 h-[1px] bg-gold" />
            <div className="w-1.5 h-1.5 rounded-full bg-gold" />
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }}>
            <SectionLabel>Fine Dining Experience</SectionLabel>
          </motion.div>

          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 60, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-[2px] bg-gold mx-auto mb-8"
          />

          <h1 className="font-display italic text-white text-5xl md:text-7xl lg:text-hero leading-tight mb-8 drop-shadow-lg">
            <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }} className="block">
              "Where Every Meal
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.8 }} className="block">
              Becomes a Memory"
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }}
            className="font-body font-light text-lg md:text-xl text-[#A09880] max-w-lg mx-auto mb-12"
          >
            Crafted with passion, served with elegance in the heart of Dhaka.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Button className="bg-gold text-[#0A0A0A] hover:bg-gold-light rounded-none h-14 px-8 font-body font-medium text-sm tracking-widest uppercase transition-all duration-300 w-full sm:w-auto">
              Explore Menu
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button variant="outline" className="border-gold text-gold hover:bg-gold/10 hover:text-gold rounded-none h-14 px-8 font-body text-sm tracking-widest uppercase transition-all duration-300 w-full sm:w-auto">
              <CalendarDays className="mr-2 w-4 h-4" />
              Reserve a Table
            </Button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20"
        >
          <span className="font-body font-light tracking-luxury text-[#8A6F2E] text-[10px]" style={{ writingMode: 'vertical-rl' }}>
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-[1px] h-12 bg-gradient-to-b from-[#8A6F2E] to-transparent"
          />
        </motion.div>
      </section>

      {/* SECTION 2: MARQUEE STRIP */}
      <section className="bg-restaurant-surface border-y border-[rgba(201,168,76,0.12)] py-4 overflow-hidden flex whitespace-nowrap group">
        <div className="animate-marquee hover:[animation-play-state:paused] flex gap-8 items-center font-display font-medium text-[#8A6F2E] text-lg tracking-luxury uppercase">
          {Array(8).fill("✦ BREAKFAST ✦ LUNCH ✦ DINNER ✦ PRIVATE DINING ✦ FINE WINE ✦ CATERING ✦ LIVE MUSIC ✦ SEASONAL MENU").map((text, i) => (
            <span key={i} className="mx-4">{text}</span>
          ))}
        </div>
      </section>

      {/* SECTION 3: ABOUT SNIPPET */}
      <section id="about" className="py-[120px] container mx-auto px-4 overflow-hidden">
        <div className="grid lg:grid-cols-[55%_45%] gap-20 items-center">

          <AnimateOnScroll className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative aspect-[3/4] w-full max-w-xl mx-auto lg:mx-0 outline outline-1 outline-gold/30 outline-offset-[12px]"
            >
              <Image src={restaurantData.aboutImage} alt="Our Story" fill className="object-cover" />

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 lg:-right-8 bg-[#0A0A0A] border border-gold/30 rounded-full px-8 py-4 shadow-2xl z-10 hidden sm:block">
                <span className="font-display italic text-gold text-2xl whitespace-nowrap">Est. {restaurantData.established}</span>
              </div>
            </motion.div>
          </AnimateOnScroll>

          <AnimateOnScroll>
            <div>
              <SectionLabel>Our Story</SectionLabel>
              <h2 className="font-display text-4xl lg:text-5xl text-white mb-6 leading-tight">
                "A Culinary Journey<br />Like No Other"
              </h2>
              <div className="w-[60px] h-[2px] bg-gold mb-8" />

              <div className="font-body font-light text-restaurant-muted text-lg leading-relaxed space-y-6 mb-12">
                <p>
                  Founded by Executive Chef Alexander Reed, La Maison represents the pinnacle of modern gastronomy infused with timeless tradition. What began as a passionate endeavor to redefine fine dining has blossomed into an award-winning destination.
                </p>
                <p>
                  We source our ingredients from the finest local artisans and global purveyors, ensuring every dish tells a story of authenticity, creativity, and uncompromising quality.
                </p>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-8 mb-12 pb-12 border-b border-restaurant-border/50">
                {restaurantData.stats.map((stat, i) => (
                  <div key={i}>
                    <p className="font-display text-3xl md:text-4xl text-gold mb-2">{stat.value}</p>
                    <p className="font-body font-light text-sm text-restaurant-faint">{stat.label}</p>
                  </div>
                ))}
              </div>

              <Link href="/team" className="font-body text-gold uppercase tracking-widest text-sm font-medium hover:underline hover:underline-offset-4 transition-all group inline-flex items-center">
                Meet Our Team
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* SECTION 4: FEATURED MENU */}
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
                    <Card className="bg-[#161616] border-transparent hover:border-gold/20 rounded-none overflow-hidden group hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(201,168,76,0.1)] transition-all duration-500 h-full flex flex-col">
                      <div className="relative h-52 w-full overflow-hidden">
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

                      <div className="p-6 flex flex-col flex-grow">
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="font-display text-2xl text-white mr-4">{item.name}</h3>
                          <span className="font-display text-xl text-gold shrink-0">৳{item.price}</span>
                        </div>

                        <p className="font-body text-sm font-light text-restaurant-muted leading-relaxed line-clamp-2 mb-6 flex-grow">
                          {item.description}
                        </p>

                        <div className="w-full h-[1px] bg-restaurant-border/30 mb-4" />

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

      {/* SECTION 5: EXPERIENCE FEATURES */}
      <section className="py-[120px] bg-restaurant-bg border-y border-restaurant-border/20">
        <div className="container mx-auto px-4">
          <AnimateOnScroll>
            <SectionHeader
              label="The La Maison Experience"
              title="&quot;Why Guests Love Us&quot;"
            />
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pt-8">
            {[
              { title: "Farm to Table", desc: "Fresh, locally sourced organic ingredients daily.", icon: "\uD83C\uDF3F" },
              { title: "Master Chefs", desc: "Culinary experts with global Michelin experience.", icon: "\uD83D\uDC68\u200D\uD83C\uDF73" },
              { title: "Fine Wine", desc: "Award-winning cellar with rare global vintages.", icon: "\uD83C\uDF77" },
              { title: "Live Music", desc: "Classic piano melodies setting the perfect mood.", icon: "\uD83C\uDFB9" }
            ].map((feat, i) => (
              <AnimateOnScroll key={i} className="text-center group">
                <div className="w-24 h-24 mx-auto bg-restaurant-surface rounded-full flex items-center justify-center border border-restaurant-border/50 group-hover:border-gold group-hover:shadow-[0_0_30px_rgba(201,168,76,0.15)] transition-all duration-500 mb-8">
                  <span className="text-4xl grayscale group-hover:grayscale-0 transition-all duration-500">{feat.icon}</span>
                </div>
                <h3 className="font-display text-2xl text-white mb-4">{feat.title}</h3>
                <div className="w-12 h-[1px] bg-gold mx-auto mb-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                <p className="font-body text-sm font-light text-restaurant-muted">{feat.desc}</p>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CHEF'S QUOTE */}
      <section ref={quoteRef} className="relative py-[160px] overflow-hidden">
        {/* Background with Parallax */}
        <motion.div
          style={{ y: quoteBgY }}
          className="absolute inset-0 z-0 w-full h-[120%] -top-[10%]"
        >
          <Image src={galleryData[5].url} alt="Chef cooking" fill className="object-cover grayscale overlay" />
        </motion.div>
        <div className="absolute inset-0 z-10 bg-[#0A0A0A]/85 backdrop-blur-[2px]" />

        <div className="relative z-20 container mx-auto px-4 max-w-3xl text-center">
          <AnimateOnScroll>
            <span className="absolute -top-16 left-0 font-display text-[160px] text-gold/20 leading-none pointer-events-none">"</span>
            <blockquote className="font-display italic text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-12 relative z-10 drop-shadow-lg">
              "Cooking is not a science, it is an art.<br />We break rules every night."
            </blockquote>
            <div className="w-20 h-[2px] bg-gold mx-auto mb-8" />
            <cite className="not-italic block">
              <span className="block font-body text-gold uppercase tracking-luxury text-sm mb-2">— {restaurantData.quote.author}</span>
              <span className="block font-body text-restaurant-muted text-xs tracking-widest uppercase">Executive Chef, {restaurantData.name}</span>
            </cite>
          </AnimateOnScroll>
        </div>
      </section>

      {/* SECTION 7: GALLERY PREVIEW */}
      <section id="gallery" className="py-[120px] bg-restaurant-surface">
        <div className="container mx-auto px-4">
          <AnimateOnScroll>
            <SectionHeader
              label="Moments & Memories"
              title="&quot;A Feast for the Eyes&quot;"
            />
          </AnimateOnScroll>

          <AnimateOnScroll>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[250px] gap-4 mb-12">
              {galleryData.slice(0, 8).map((img, i) => (
                <div
                  key={img.id}
                  className={`relative overflow-hidden group ${i === 0 || i === 4 ? "md:col-span-2 lg:col-span-2" : ""
                    }`}
                >
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0A0A0A]/0 group-hover:bg-[#0A0A0A]/40 transition-colors duration-500 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border border-gold/50 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-500">
                      <Plus className="text-gold w-6 h-6" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link href="/gallery" className="font-body text-gold uppercase tracking-widest text-sm font-medium hover:underline hover:underline-offset-4 transition-all group inline-flex items-center">
                Explore Full Gallery
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* SECTION 8: RESERVATION CTA BANNER */}
      <section className="relative py-[140px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image src={galleryData[1].url} alt="Reserve Table" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/90" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center max-w-2xl">
          <AnimateOnScroll>
            <SectionLabel>Our Table Awaits</SectionLabel>
            <h2 className="font-display italic text-5xl md:text-6xl text-white mb-6">
              "Ready for an Unforgettable Evening?"
            </h2>
            <p className="font-body text-lg text-restaurant-muted mb-10 font-light">
              Book your table and let us take care of the rest.
            </p>

            <Button className="bg-gold text-black hover:bg-gold-light rounded-none h-16 px-12 font-body uppercase tracking-widest text-sm mb-10 w-full sm:w-auto transform hover:scale-105 transition-all shadow-[0_0_30px_rgba(201,168,76,0.3)]">
              Reserve Your Table
              <ArrowRight className="ml-3 w-5 h-5" />
            </Button>

            <div>
              <p className="font-body text-sm font-light text-restaurant-faint mb-2">Or call us directly:</p>
              <a href={`tel:${restaurantData.phone.replace(/[^0-9+]/g, '')}`} className="font-body text-gold text-xl tracking-wide hover:text-white transition-colors">
                {restaurantData.phone}
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* SECTION 9: TESTIMONIALS */}
      <section className="py-[120px] bg-restaurant-bg">
        <div className="container mx-auto px-4">
          <AnimateOnScroll>
            <SectionHeader
              label="What Guests Say"
              title="&quot;Stories from Our Table&quot;"
            />
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonialsData.map((test, i) => (
              <AnimateOnScroll key={test.id} className="h-full delay-100">
                <Card className="bg-[#161616] border-transparent hover:border-gold/20 rounded-none p-8 h-full flex flex-col group transition-all duration-300">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className={`w-4 h-4 ${idx < test.rating ? "text-gold fill-gold" : "text-restaurant-faint"}`} />
                    ))}
                  </div>

                  <p className="font-body italic font-light text-restaurant-muted leading-relaxed mb-8 flex-grow">
                    "{test.review}"
                  </p>

                  <div className="w-full h-[1px] bg-restaurant-border/30 mb-6 group-hover:bg-gold/30 transition-colors" />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center font-display text-lg font-bold border border-gold/20">
                        {test.name.charAt(0)}
                      </div>
                      <span className="font-body text-white text-sm tracking-wide">{test.name}</span>
                    </div>
                    <Badge variant="outline" className="border-gold/20 text-restaurant-muted bg-transparent text-[10px] uppercase font-normal rounded-none">
                      {test.source}
                    </Badge>
                  </div>
                </Card>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9.5: HOURS AND FIND US */}
      <HoursAndFindUs 
        data={{
          businessHours: restaurantData.businessHours,
          address: restaurantData.address,
          phone: restaurantData.phone,
          email: restaurantData.email,
        }} 
      />

      {/* SECTION 10: INSTAGRAM STRIP */}
      <section className="py-20 bg-restaurant-surface border-t border-restaurant-border/30">
        <div className="container mx-auto px-4 text-center">
          <AnimateOnScroll>
            <SectionLabel>Follow Our Journey</SectionLabel>
            <div className="flex justify-center mb-6">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-white transition-colors">
                <Instagram className="w-12 h-12 stroke-[1.5]" />
              </a>
            </div>
            <h3 className="font-display text-3xl text-white mb-4">@lamaison.dhaka</h3>
            <p className="font-body text-restaurant-muted text-sm font-light mb-8 max-w-md mx-auto">
              See our daily specials, exclusive behind the scenes, and share your memorable moments.
            </p>
            <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-black rounded-none h-12 px-8 font-body uppercase tracking-widest text-xs transition-colors">
              Follow on Instagram
            </Button>
          </AnimateOnScroll>
        </div>
      </section>

    </div>
  );
}
