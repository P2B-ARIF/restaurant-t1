'use client';

import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Button } from '@/components/ui/button';
import { galleryData } from '@/data/gallery';
import { restaurantData } from '@/data/restaurant';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const ReservationCTA = () => {

    return (

        <section className="relative py-[140px] flex items-center justify-center">
            <div className="absolute inset-0 z-0">
                <Image src={galleryData[1].url} alt="Reserve Table" fill className="object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/90" />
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
    )
}

export default ReservationCTA