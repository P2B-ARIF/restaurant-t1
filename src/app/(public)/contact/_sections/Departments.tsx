"use client";

import { CalendarDays, Camera, PartyPopper, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import type { SContactPageData } from "@/types/sanity";

interface DepartmentsProps {
  page: SContactPageData;
}

const ICON_MAP: Record<string, any> = {
  'reservations': CalendarDays,
  'events': PartyPopper,
  'press': Camera,
  'mail': Mail
};

export default function Departments({ page }: DepartmentsProps) {
  if (!page.departments) return null;

  return (
    <section className="py-[120px] bg-slate-100">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {page.departments.map((dept, i) => {
            const Icon = ICON_MAP[dept.icon] || Mail;

            return (
              <AnimateOnScroll key={i} delay={0.1 * (i + 1)}>
                <div className="border border-slate-800/20 bg-white p-10 text-center hover:bg-gray-100 transition-colors h-full flex flex-col items-center">
                  <div className="w-16 h-16 bg-gray-500/40 rounded-full flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-gray-800" />
                  </div>
                  <h3 className="font-display text-2xl text-gray-800 mb-4">{dept.title}</h3>
                  <p className="font-body font-light text-gray-600 mb-6 grow">
                    {dept.description}
                  </p>
                  <div className="space-y-2">
                    <p className="font-body text-sm font-medium text-gray-800">{dept.contactValue}</p>
                    {dept.title === 'Reservations' ? (
                      <Link href="/reservation" className="text-gray-800 text-xs uppercase tracking-widest hover:underline hover:underline-offset-4 font-body block">Book Now →</Link>
                    ) : (
                      <a href={`mailto:${dept.contactValue}`} className="text-gray-800 text-xs uppercase tracking-widest hover:underline hover:underline-offset-4 font-body block">Enquire →</a>
                    )}
                  </div>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
