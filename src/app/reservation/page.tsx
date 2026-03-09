"use client";

import { useState } from "react";
import Hero from "./_sections/Hero";
import ReservationForm from "./_sections/ReservationForm";
import ReservationInfo from "./_sections/ReservationInfo";

export default function ReservationPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});

  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">
      {/* SECTION 1: HERO */}
      <Hero />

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
