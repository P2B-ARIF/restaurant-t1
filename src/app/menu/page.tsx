"use client";

import dynamic from "next/dynamic";
import { MenuSkeleton } from "@/components/skeletons/MenuSkeleton";

const MenuSection = dynamic(() => import("@/components/sections/MenuSection"), {
  loading: () => <MenuSkeleton />,
});

export default function MenuPage() {
  return <MenuSection />;
}
