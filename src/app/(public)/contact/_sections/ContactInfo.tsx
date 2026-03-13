"use client";

import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Card } from "@/components/ui/card";
import type { SRestaurantInfo } from "@/types/sanity";

interface ContactInfoProps {
  info: SRestaurantInfo;
}

export default function ContactInfo({ info }: ContactInfoProps) {
  return (
    <div className="space-y-6 lg:mt-12">
      <AnimateOnScroll delay={0.2}>
        <Card className="bg-[#161616] border-restaurant-border/20 rounded-none p-8 flex gap-6 items-start hover:border-gold/30 transition-colors">
          <div className="w-12 h-12 bg-gold/10 flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5 text-gold" />
          </div>
          <div>
            <h3 className="font-display text-2xl text-white mb-2">Visit Us</h3>
            <p className="font-body font-light text-restaurant-muted leading-relaxed mb-4">
              {info.address}
            </p>
            <div className="font-body text-xs text-[#A09880] uppercase tracking-widest space-y-1">
              {info.businessHours.filter(bh => !bh.isClosed).slice(0, 1).map((bh, i) => (
                <p key={i}>Open Daily: {bh.openTime} – {bh.closeTime}</p>
              ))}
              <p>Closed on {info.closedDays?.join(' & ') || 'Sundays'}</p>
            </div>
          </div>
        </Card>
      </AnimateOnScroll>

      <AnimateOnScroll delay={0.3}>
        <Card className="bg-[#161616] border-restaurant-border/20 rounded-none p-8 flex gap-6 items-start hover:border-gold/30 transition-colors">
          <div className="w-12 h-12 bg-gold/10 flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5 text-gold" />
          </div>
          <div>
            <h3 className="font-display text-2xl text-white mb-2">Call Us</h3>
            <a href={`tel:${info.phone.replace(/[^0-9+]/g, '')}`} className="font-body font-light text-restaurant-muted hover:text-white transition-colors text-lg mb-2 block">
              {info.phone}
            </a>
            <p className="font-body text-xs text-[#A09880] uppercase tracking-widest">
              Available during business hours
            </p>
          </div>
        </Card>
      </AnimateOnScroll>

      <AnimateOnScroll delay={0.4}>
        <Card className="bg-[#161616] border-restaurant-border/20 rounded-none p-8 flex gap-6 items-start hover:border-gold/30 transition-colors">
          <div className="w-12 h-12 bg-gold/10 flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5 text-gold" />
          </div>
          <div>
            <h3 className="font-display text-2xl text-white mb-2">Email Us</h3>
            <a href={`mailto:${info.email}`} className="font-body font-light text-restaurant-muted hover:text-white transition-colors block mb-1">{info.email}</a>
            <p className="font-body text-xs text-[#A09880] uppercase tracking-widest">
              Reply within 24 hours
            </p>
          </div>
        </Card>
      </AnimateOnScroll>

      <AnimateOnScroll delay={0.5}>
        <Card className="bg-[#161616] border-restaurant-border/20 rounded-none p-8 flex flex-col sm:flex-row gap-6 items-center sm:items-start justify-between hover:border-gold/30 transition-colors text-center sm:text-left">
          <div>
            <h3 className="font-display text-2xl text-white mb-2">Follow Us</h3>
            <p className="font-body text-xs text-[#A09880] uppercase tracking-widest mb-4 sm:mb-0">
              Stay updated with our latest
            </p>
          </div>
          <div className="flex gap-4">
            {info.socialLinks.map((link, i) => (
              <a 
                key={i} 
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-full border border-restaurant-border flex items-center justify-center text-restaurant-muted hover:text-gold hover:border-gold transition-all duration-300 uppercase text-[10px]"
              >
                {link.platform.slice(0, 2)}
              </a>
            ))}
          </div>
        </Card>
      </AnimateOnScroll>
    </div>
  );
}
