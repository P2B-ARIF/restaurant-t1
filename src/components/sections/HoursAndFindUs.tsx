"use client";

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { RestaurantInfo } from '@/types'

interface Props {
  data: Pick<RestaurantInfo, 'businessHours' | 'address' | 'phone' | 'email'>
}

const leftVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] as const } }
}

const rightVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] as const } }
}

const rowVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.07, duration: 0.4 }
  })
}

export default function HoursAndFindUs({ data }: Props) {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  return (
    <section className="bg-[#0F0D0B] border-t border-[rgba(201,168,76,0.2)]">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* LEFT: HOURS */}
          <motion.div variants={leftVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            {/* Column Header */}
            <div className="flex items-center gap-3 mb-8">
              <span className="inline-block w-10 h-px bg-gold align-middle" />
              <span className="text-gold text-sm font-normal uppercase tracking-[0.25em] font-body">
                Hours
              </span>
            </div>

            {/* Hours List */}
            <div>
              {data.businessHours.map((hour, i) => (
                <motion.div
                  key={hour.day}
                  custom={i}
                  variants={rowVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  className="flex justify-between items-center py-4 border-b border-white/[0.06]"
                >
                  <span className={`font-body text-base ${
                    hour.day === today 
                      ? 'text-gold font-semibold' 
                      : 'text-[#F5F0E8] font-light'
                  }`}>
                    {hour.day}
                  </span>

                  {hour.isClosed ? (
                    <Badge className="bg-[#6B2737] hover:bg-[#6B2737] text-white text-sm font-normal rounded-sm px-3 py-1 border-0">
                      Closed
                    </Badge>
                  ) : (
                    <span className={`font-body text-base ${
                      hour.day === today 
                        ? 'text-gold font-bold' 
                        : 'text-[#F5F0E8] font-normal'
                    }`}>
                      {hour.openTime} - {hour.closeTime}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: FIND US */}
          <motion.div variants={rightVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            {/* Column Header */}
            <div className="flex items-center gap-3 mb-8">
              <span className="inline-block w-10 h-px bg-gold align-middle" />
              <span className="text-gold text-sm font-normal uppercase tracking-[0.25em] font-body">
                Find Us
              </span>
            </div>

            {/* Contact Items */}
            <div>
              {/* Address */}
              <div className="flex items-start gap-5 py-5 border-b border-white/[0.06]">
                <MapPin size={20} className="text-gold mt-1 flex-shrink-0" />
                <div>
                  {data.address.split(', ').map((line, i) => (
                    <p key={i} className="text-[#F5F0E8] font-body font-light text-base leading-7">
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-5 py-5 border-b border-white/[0.06]">
                <Phone size={20} className="text-gold flex-shrink-0" />
                <a 
                  href={`tel:${data.phone.replace(/[^0-9+]/g, '')}`}
                  className="text-[#F5F0E8] font-body font-light text-base hover:text-gold transition-colors duration-300"
                >
                  {data.phone}
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-5 py-5 border-b border-white/[0.06]">
                <Mail size={20} className="text-gold flex-shrink-0" />
                <a 
                  href={`mailto:${data.email}`}
                  className="text-[#F5F0E8] font-body font-light text-base hover:text-gold transition-colors duration-300"
                >
                  {data.email}
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
