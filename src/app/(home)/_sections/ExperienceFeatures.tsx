"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";

const ExperienceFeatures = () => {
    return (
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
                            <div className="w-12 h-px bg-gold mx-auto mb-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                            <p className="font-body text-sm font-light text-restaurant-muted">{feat.desc}</p>
                        </AnimateOnScroll>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ExperienceFeatures