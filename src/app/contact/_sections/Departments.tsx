"use client";

import { CalendarDays, Camera, PartyPopper } from "lucide-react";
import Link from "next/link";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export default function Departments() {
  return (
    <section className="py-[120px] bg-[#0A0A0A]">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">

          <AnimateOnScroll delay={0.1}>
            <div className="border border-restaurant-border/20 p-10 text-center hover:bg-[#111111] transition-colors h-full flex flex-col items-center">
              <div className="w-16 h-16 bg-gold/5 rounded-full flex items-center justify-center mb-6">
                <CalendarDays className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-display text-2xl text-white mb-4">Reservations</h3>
              <p className="font-body font-light text-restaurant-muted mb-6 grow">
                For immediate bookings or modifications to existing reservations.
              </p>
              <div className="space-y-2">
                <p className="font-body text-sm font-medium text-white">Call/book online</p>
                <Link href="/reservation" className="text-gold text-xs uppercase tracking-widest hover:underline hover:underline-offset-4 font-body block">Book Now →</Link>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.2}>
            <div className="border border-restaurant-border/20 p-10 text-center hover:bg-[#111111] transition-colors h-full flex flex-col items-center">
              <div className="w-16 h-16 bg-gold/5 rounded-full flex items-center justify-center mb-6">
                <PartyPopper className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-display text-2xl text-white mb-4">Private Events</h3>
              <p className="font-body font-light text-restaurant-muted mb-6 grow">
                Host your next corporate dinner, birthday, or anniversary with us.
              </p>
              <div className="space-y-2">
                <p className="font-body text-sm font-medium text-white">events@lamaison.com</p>
                <a href="mailto:events@lamaison.com" className="text-gold text-xs uppercase tracking-widest hover:underline hover:underline-offset-4 font-body block">Enquire →</a>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.3}>
            <div className="border border-restaurant-border/20 p-10 text-center hover:bg-[#111111] transition-colors h-full flex flex-col items-center">
              <div className="w-16 h-16 bg-gold/5 rounded-full flex items-center justify-center mb-6">
                <Camera className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-display text-2xl text-white mb-4">Press & Media</h3>
              <p className="font-body font-light text-restaurant-muted mb-6 grow">
                For press inquiries, high-res images, and media features.
              </p>
              <div className="space-y-2">
                <p className="font-body text-sm font-medium text-white">press@lamaison.com</p>
                <a href="mailto:press@lamaison.com" className="text-gold text-xs uppercase tracking-widest hover:underline hover:underline-offset-4 font-body block">Contact PR →</a>
              </div>
            </div>
          </AnimateOnScroll>

        </div>
      </div>
    </section>
  );
}
