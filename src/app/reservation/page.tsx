"use client";

import HeroSection from "@/components/sections/HeroSection";
import { useState } from "react";
import ReservationForm from "./_sections/ReservationForm";
import ReservationInfo from "./_sections/ReservationInfo";

export default function ReservationPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});

  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">
      {/* SECTION 1: HERO */}
      <HeroSection
        title="Reservations"
        subtitle="Secure Your Table at La Maison"
        backgroundImage="/images/jason-leung-poI7DelFiVA-unsplash.jpg"
        breadcrumb="Reservation"
      />

      {/* SECTION 2: RESERVATION FORM + INFO */}
      <section className="py-[100px]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-[60%_1fr] gap-16">
            {/* LEFT: MULTI-STEP FORM */}
            <ReservationForm
              formData={formData}
              setFormData={setFormData}
              step={step}
              setStep={setStep}
            />

            {/* RIGHT: INFO */}
            <ReservationInfo />
          </div>
        </div>
      </section>
    </div>
  );
}
