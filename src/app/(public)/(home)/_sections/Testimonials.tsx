'use client';

import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { testimonialsData } from '@/data/testimonials';
import { Star } from 'lucide-react';

const Testimonials = () => {
    return (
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

                                <p className="font-body italic font-light text-restaurant-muted leading-relaxed mb-8 grow">
                                    "{test.review}"
                                </p>

                                <div className="w-full h-px bg-restaurant-border/30 mb-6 group-hover:bg-gold/30 transition-colors" />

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
    )
}

export default Testimonials