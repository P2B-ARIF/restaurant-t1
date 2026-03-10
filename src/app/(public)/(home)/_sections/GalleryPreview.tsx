'use client';

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { galleryData } from "@/data/gallery";
import { ArrowRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const GalleryPreview = () => {
    return (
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
    )
}

export default GalleryPreview