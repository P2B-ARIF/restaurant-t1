"use client";

import dynamic from "next/dynamic";
import { MenuSkeleton } from "@/components/skeletons/MenuSkeleton";

const MenuContent = dynamic(() => import("@/components/sections/MenuSection"), {
  loading: () => <MenuSkeleton />,
});

export default function MenuSection() {
  return <MenuContent />;
}
