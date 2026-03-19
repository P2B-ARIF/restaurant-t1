"use client";

import type { SRestaurantInfo } from "@/types/sanity";

interface MapProps {
  info: SRestaurantInfo;
}

export default function Map({ info }: MapProps) {
  if (!info.mapEmbedUrl) return null;

  return (
    <section className="relative w-full h-[450px] border-y border-gold/20">
      <iframe
        src={info.mapEmbedUrl}
        width="100%"
        height="100%"
        style={{ border: 0, filter: "grayscale(100%) invert(85%) contrast(95%)" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0"
        title="Restaurant Location Map"
      />
      {/* Overlay to prevent scroll trapping on hover */}
      <div className="absolute inset-0 bg-transparent pointer-events-none" />
    </section>
  );
}
