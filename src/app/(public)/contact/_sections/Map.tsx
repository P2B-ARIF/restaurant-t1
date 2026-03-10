"use client";

import { restaurantData } from "@/data/restaurant";

export default function Map() {
  return (
    <section className="relative w-full h-[450px] border-y border-gold/20">
      <iframe
        src={restaurantData.mapEmbedUrl}
        width="100%"
        height="100%"
        style={{ border: 0, filter: "grayscale(100%) invert(85%) contrast(95%)" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0"
      />
      {/* Overlay to prevent scroll trapping on hover */}
      <div className="absolute inset-0 bg-transparent pointer-events-none" />
    </section>
  );
}
