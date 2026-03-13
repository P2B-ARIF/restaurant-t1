"use client";

import { BackToTop } from "@/components/layout/BackToTop";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/layout/PageTransition";
import { PreLoader } from "@/components/layout/PreLoader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { useEffect, useState } from "react";
import { ReactLenis } from "lenis/react";
import type { SRestaurantInfo } from "@/types/sanity";

export function ClientLayout({
  children,
  info,
}: {
  children: React.ReactNode;
  info: SRestaurantInfo;
}) {
  const [loading, setLoading] = useState(true);

  // Disable scroll while preloader is active
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [loading]);

  return (
    <>
      <ReactLenis root />
      <PreLoader onComplete={() => setLoading(false)} />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <PageTransition>
        <main className="grow">{children}</main>
      </PageTransition>
      <Footer info={info} />
      <BackToTop />
    </>
  );
}
