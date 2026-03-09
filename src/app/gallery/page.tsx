"use client";

import dynamic from "next/dynamic";
import { GallerySkeleton } from "@/components/skeletons/GallerySkeleton";

const GallerySection = dynamic(() => import("@/components/sections/GallerySection"), {
  loading: () => <GallerySkeleton />,
});

export default function GalleryPage() {
  return <GallerySection />;
}
