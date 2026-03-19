'use client';

import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { SHeroData } from '@/types/sanity'
import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Badge } from '@/components/ui/badge'

interface Props {
  hero: SHeroData
  seasonalBadge?: string
}

export default function MenuHero({ hero, seasonalBadge }: Props) {
  return (
    <section className="relative w-full h-[60vh] min-h-125 overflow-hidden flex items-center justify-center pt-20">
      <Image
        src={urlFor(hero.backgroundImage).width(1920).height(1080).format('webp').url()}
        alt={hero.backgroundImage?.alt ?? 'Our Menu'}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      
      <div className="absolute inset-0 bg-linear-to-b from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/40 z-10" />

      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <SectionLabel className="text-white">Our Menu</SectionLabel>
          <h1 className="font-display italic text-white text-4xl md:text-6xl lg:text-7xl leading-tight mb-8 drop-shadow-xl mt-4">
            {hero.headingLine1 && <span className="block">{hero.headingLine1}</span>}
            {hero.headingLine2 && <span className="block">{hero.headingLine2}</span>}
            {hero.headingAccentLine && (
              <span className="block text-white">{hero.headingAccentLine}</span>
            )}
          </h1>
          {seasonalBadge && (
            <Badge className="bg-gray-500/10 text-white border-green-500/30 rounded-none px-6 py-2 uppercase tracking-widest font-body font-normal text-xs backdrop-blur-md">
              {seasonalBadge}
            </Badge>
          )}
        </motion.div>
      </div>
    </section>
  )
}
