"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function GallerySkeleton() {
  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">
      <section className="relative h-[50vh] w-full flex items-center justify-center">
         <Skeleton className="absolute inset-0 z-0 bg-[#161616]" />
         <div className="relative z-10 text-center flex flex-col items-center">
           <SectionLabel>Gallery</SectionLabel>
           <Skeleton className="h-16 w-[50vw] mt-4 mb-6 bg-restaurant-border/20 rounded-none" />
         </div>
      </section>

      <section className="py-[100px] min-h-screen">
        <div className="container mx-auto px-4">
          <div className="flex justify-center mb-16 gap-4">
            {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-12 w-24 bg-[#161616] rounded-none border border-restaurant-border/10" />)}
          </div>
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4 max-w-7xl mx-auto">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <Skeleton 
                key={i} 
                className={`w-full bg-[#161616] rounded-none border border-restaurant-border/10 ${i % 3 === 0 ? 'h-64' : i % 2 === 0 ? 'h-96' : 'h-48'}`} 
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
