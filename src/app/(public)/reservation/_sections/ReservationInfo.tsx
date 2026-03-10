"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { restaurantData } from "@/data/restaurant";
import { Clock, CreditCard, MapPin, Phone } from "lucide-react";

export default function ReservationInfo() {
  return (
    <div className="space-y-8">
      {/* Restaurant Info Card */}
      <AnimateOnScroll delay={0.2}>
        <div className="bg-[#111111] p-8 lg:p-10 border border-restaurant-border/20">
          <h3 className="font-display text-2xl text-white mb-6">Restaurant Information</h3>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-gold mt-1 shrink-0" />
              <div>
                <p className="text-white font-medium mb-1">Location</p>
                <p className="text-restaurant-muted text-sm">{restaurantData.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-5 h-5 text-gold mt-1 shrink-0" />
              <div>
                <p className="text-white font-medium mb-1">Contact</p>
                <p className="text-restaurant-muted text-sm">{restaurantData.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-5 h-5 text-gold mt-1 shrink-0" />
              <div>
                <p className="text-white font-medium mb-1">Hours</p>
                <p className="text-restaurant-muted text-sm">
                  Tuesday - Saturday: 11:00 AM - 11:00 PM<br />
                  Sunday: Closed<br />
                  Monday: Closed
                </p>
              </div>
            </div>
          </div>
        </div>
      </AnimateOnScroll>

      {/* Policies Card */}
      <AnimateOnScroll delay={0.3}>
        <div className="bg-[#111111] p-8 lg:p-10 border border-restaurant-border/20">
          <h3 className="font-display text-2xl text-white mb-6">Reservation Policies</h3>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <CreditCard className="w-5 h-5 text-gold mt-1 shrink-0" />
              <div>
                <p className="text-white font-medium mb-1">Payment</p>
                <p className="text-restaurant-muted text-sm">
                  No payment required for reservations under 6 guests. For parties of 6 or more, a credit card hold is required.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-5 h-5 text-gold mt-1 shrink-0" />
              <div>
                <p className="text-white font-medium mb-1">Cancellation</p>
                <p className="text-restaurant-muted text-sm">
                  Free cancellation up to 4 hours before your reservation time. Late cancellations may incur a fee.
                </p>
              </div>
            </div>
          </div>
        </div>
      </AnimateOnScroll>

      {/* FAQ Accordion */}
      <AnimateOnScroll delay={0.4}>
        <div className="bg-[#111111] p-8 lg:p-10 border border-restaurant-border/20">
          <h3 className="font-display text-2xl text-white mb-6">Frequently Asked Questions</h3>

          <Accordion className="space-y-4">
            <AccordionItem value="item-1" className="border-restaurant-border/20">
              <AccordionTrigger className="text-white hover:text-gold">
                Can I modify my reservation?
              </AccordionTrigger>
              <AccordionContent className="text-restaurant-muted">
                Yes, you can modify your reservation up to 4 hours before your scheduled time. Please call us directly for any changes.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-restaurant-border/20">
              <AccordionTrigger className="text-white hover:text-gold">
                Do you accommodate dietary restrictions?
              </AccordionTrigger>
              <AccordionContent className="text-restaurant-muted">
                Absolutely! Please mention any dietary restrictions or allergies in the special requests field when making your reservation.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-restaurant-border/20">
              <AccordionTrigger className="text-white hover:text-gold">
                Is there a dress code?
              </AccordionTrigger>
              <AccordionContent className="text-restaurant-muted">
                We recommend smart casual attire. For dinner service, we suggest business casual or formal wear.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border-restaurant-border/20">
              <AccordionTrigger className="text-white hover:text-gold">
                What if I'm running late?
              </AccordionTrigger>
              <AccordionContent className="text-restaurant-muted">
                We hold reservations for 15 minutes past the scheduled time. If you're running late, please call us and we'll do our best to accommodate you.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </AnimateOnScroll>
    </div>
  );
}
