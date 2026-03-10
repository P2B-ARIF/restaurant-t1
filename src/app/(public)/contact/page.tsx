"use client";

import HeroSection from "@/components/sections/HeroSection";
import ContactForm from "./_sections/ContactForm";
import ContactInfo from "./_sections/ContactInfo";
import Departments from "./_sections/Departments";
import Map from "./_sections/Map";

export default function ContactPage() {
  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">
      {/* SECTION 1: HERO */}
      <HeroSection
        title="Get In Touch"
        subtitle="We'd Love to Hear From You"
        backgroundImage="/images/jay-wennington-N_Y88TWmGwA-unsplash.jpg"
        breadcrumb="Contact"
      />

      {/* SECTION 2: CONTACT FORM + INFO */}
      <section className="py-[100px] relative z-20 -mt-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-[55%_45%] gap-8 items-start">
            {/* LEFT: FORM */}
            <ContactForm />

            {/* RIGHT: INFO CARDS */}
            <ContactInfo />
          </div>
        </div>
      </section>

      {/* SECTION 3: MAP */}
      <Map />

      {/* SECTION 4: DEPARTMENTS CARDS */}
      <Departments />
    </div>
  );
}
