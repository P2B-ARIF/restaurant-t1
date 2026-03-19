'use client';

import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { SHeroData } from '@/types/sanity'
import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'

interface Props {
  hero: SHeroData
}

export default function GalleryHero({ hero }: Props) {
  return (
    <section className="relative w-full h-[60vh] min-h-[500px] overflow-hidden flex items-center justify-center pt-20">
      {hero.backgroundImage && (
        <Image
          src={urlFor(hero.backgroundImage).width(1920).height(1080).format('webp').url()}
          alt={hero.backgroundImage?.alt ?? 'Our Gallery'}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      )}
      
      <div className="absolute inset-0 bg-linear-to-b from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/40 z-10" />

      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <SectionLabel className="text-white">Gallery</SectionLabel>
          <h1 className="font-display italic text-white text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 drop-shadow-xl mt-4">
            {hero.headingLine1 && <span className="block">{hero.headingLine1}</span>}
            {hero.headingLine2 && <span className="block">{hero.headingLine2}</span>}
            {hero.headingAccentLine && (
              <span className="block text-white">{hero.headingAccentLine}</span>
            )}
          </h1>
          {hero.subtext && (
            <p className="font-body font-light text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
              {hero.subtext}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
