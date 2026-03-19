"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Clock, CreditCard, MapPin, Phone } from "lucide-react";
import type { SReservationPageData, SRestaurantInfo } from "@/types/sanity";

interface ReservationInfoProps {
  pageData: SReservationPageData;
  info: SRestaurantInfo;
}

export default function ReservationInfo({ pageData, info }: ReservationInfoProps) {
  return (
    <div className="space-y-8">
      {/* Restaurant Info Card */}
      <AnimateOnScroll delay={0.2}>
        <div className="bg-white p-8 lg:p-10 border border-gray-500/20">
          <h3 className="font-display text-2xl text-gray-900 mb-6">Restaurant Information</h3>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-gray-600 mt-1 shrink-0" />
              <div>
                <p className="text-gray-800 font-medium mb-1">Location</p>
                <p className="text-gray-700 text-sm">{info.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-5 h-5 text-gray-600 mt-1 shrink-0" />
              <div>
                <p className="text-gray-800 font-medium mb-1">Contact</p>
                <p className="text-gray-700 text-sm">{info.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-5 h-5 text-gray-600 mt-1 shrink-0" />
              <div>
                <p className="text-gray-800 font-medium mb-1">Business Hours</p>
                <div className="text-gray-700 text-sm space-y-1">
                  {info.businessHours.map((bh, i) => (
                    <div key={i} className="flex justify-between gap-4">
                      <span>{bh.day}:</span>
                      <span>{bh.isClosed ? 'Closed' : `${bh.openTime} - ${bh.closeTime}`}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimateOnScroll>

      {/* Policies Card */}
      <AnimateOnScroll delay={0.3}>
        <div className="bg-white p-8 lg:p-10 border border-restaurant-border/20">
          <h3 className="font-display text-2xl text-gray-900 mb-6">Reservation Policies</h3>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <CreditCard className="w-5 h-5 text-gray-600 mt-1 shrink-0" />
              <div>
                <p className="text-gray-900 font-medium mb-1">Group Bookings</p>
                <p className="text-gray-600 text-sm">{info.largeGroupNote}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-5 h-5 text-gray-600 mt-1 shrink-0" />
              <div>
                <p className="text-gray-900 font-medium mb-1">Cancellation</p>
                <p className="text-gray-600 text-sm">{info.cancellationPolicy}</p>
              </div>
            </div>
          </div>
        </div>
      </AnimateOnScroll>

      {/* FAQ Accordion */}
      {pageData.faq && pageData.faq.length > 0 && (
        <AnimateOnScroll delay={0.4}>
          <div className="bg-white p-8 lg:p-10 border border-restaurant-border/20">
            <h3 className="font-display text-2xl text-gray-900 mb-6">Frequently Asked Questions</h3>

            <Accordion className="space-y-4">
              {pageData.faq.map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-restaurant-border/20">
                  <AccordionTrigger className="text-gray-900 hover:text-gray-500 text-left">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </AnimateOnScroll>
      )}
    </div>
  );
}
