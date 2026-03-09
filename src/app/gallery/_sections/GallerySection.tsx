"use client";

import { GallerySkeleton } from "@/components/skeletons/GallerySkeleton";
import dynamic from "next/dynamic";

const GalleryContent = dynamic(() => import("@/components/sections/GallerySection"), {
  loading: () => <GallerySkeleton />,
});

export default function GallerySection() {
  return <GalleryContent />;
}
