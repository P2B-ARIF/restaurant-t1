"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format, addDays, isPast, isMonday } from "date-fns";
import { CalendarIcon, MousePointerClick, Check, Minus, Plus, MapPin, Phone, Clock, CreditCard, Info } from "lucide-react";

import { restaurantData } from "@/data/restaurant";
import { galleryData } from "@/data/gallery";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { toast } from "sonner";

const step1Schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(11, "Valid phone number required"),
  occasion: z.string().optional(),
  requests: z.string().max(500).optional(),
});

type Step1Values = z.infer<typeof step1Schema>;

const TIME_SLOTS = [
  "11:00", "12:00", "13:00", "14:00",
  "19:00", "20:00", "20:30", "21:00"
];

// In reality, you'd fetch this from a server.
const UNAVAILABLE_SLOTS = ["13:00", "20:00"];

export default function ReservationPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<Step1Values>>({});
  
  // Step 2 State
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState<string>("");
  const [guests, setGuests] = useState<number>(2);

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Form hook for Step 1
  const form = useForm<Step1Values>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      occasion: "none",
      requests: "",
    },
  });

  const onStep1Submit = (data: Step1Values) => {
    setFormData(data);
    setStep(2);
  };

  const handleStep2Next = () => {
    if (!date) {
      toast.error("Please select a date.");
      return;
    }
    if (!time) {
      toast.error("Please select a time.");
      return;
    }
    setStep(3);
  };

  const handleConfirmReservation = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setShowSuccess(true);
  };

  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">
      
      {/* SECTION 1: HERO */}
      <section className="relative h-[50vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={galleryData[8]?.url || "/placeholder.jpg"}
            alt="Dining Room"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/40" />
        </div>
        
        <div className="relative z-10 text-center px-4 mt-12 flex flex-col items-center">
          <AnimateOnScroll>
            <SectionLabel>Reservations</SectionLabel>
            <h1 className="font-display italic text-5xl md:text-6xl lg:text-7xl text-white mt-4 mb-6 drop-shadow-lg">
              "Secure Your Table at<br />La Maison"
            </h1>
            <p className="font-body font-light text-[#A09880] text-lg tracking-wide max-w-lg mx-auto">
              We recommend booking at least 24 hours in advance.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* SECTION 2: RESERVATION FORM + INFO */}
      <section className="py-[100px]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-[60%_1fr] gap-16">
            
            {/* LEFT: MULTI-STEP FORM */}
            <div className="min-w-0">
              
              {/* Step Indicator */}
              <div className="flex items-center justify-between relative mb-12 max-w-md mx-auto">
                <div className="absolute top-4 left-0 right-0 h-[2px] bg-restaurant-border z-0" />
                
                {/* Connecting lines dynamic width based on step */}
                <div 
                  className="absolute top-4 left-0 h-[2px] bg-gold z-0 transition-all duration-500" 
                  style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
                />

                {[
                  { num: 1, label: "Details" },
                  { num: 2, label: "Date" },
                  { num: 3, label: "Confirm" }
                ].map((s) => (
                  <div key={s.num} className="relative z-10 flex flex-col items-center gap-3 bg-restaurant-bg px-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-display text-sm custom-transition
                      ${step > s.num ? 'bg-gold text-black' : step === s.num ? 'bg-gold text-black outline outline-2 outline-offset-4 outline-gold/50' : 'bg-[#161616] border border-restaurant-border text-restaurant-muted'}`}
                    >
                      {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                    </div>
                    <span className={`font-body text-xs uppercase tracking-widest ${step >= s.num ? 'text-gold' : 'text-restaurant-muted'}`}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Form Areas mapped to steps */}
              <div className="bg-[#111111] p-8 md:p-10 border border-restaurant-border/20 shadow-2xl relative min-h-[500px]">
                
                {/* STEP 1: Details */}
                {step === 1 && (
                  <AnimateOnScroll className="h-full flex flex-col">
                    <h2 className="font-display text-3xl text-white mb-8">Personal Information</h2>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onStep1Submit)} className="space-y-6 flex-grow flex flex-col">
                        <div className="grid sm:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">Full Name *</FormLabel>
                                <FormControl>
                                  <Input placeholder="John Doe" className="bg-[#161616] border-restaurant-border/50 text-white focus-visible:ring-gold h-12 rounded-none" {...field} />
                                </FormControl>
                                <FormMessage className="text-red-400" />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">Email Address *</FormLabel>
                                <FormControl>
                                  <Input placeholder="john@example.com" type="email" className="bg-[#161616] border-restaurant-border/50 text-white focus-visible:ring-gold h-12 rounded-none" {...field} />
                                </FormControl>
                                <FormMessage className="text-red-400" />
                              </FormItem>
                            )}
                          />
                        </div>
                        
                        <div className="grid sm:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">Phone Number *</FormLabel>
                                <FormControl>
                                  <Input placeholder="+880 1700-000000" className="bg-[#161616] border-restaurant-border/50 text-white focus-visible:ring-gold h-12 rounded-none" {...field} />
                                </FormControl>
                                <FormMessage className="text-red-400" />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="occasion"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">Occasion (Optional)</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger className="bg-[#161616] border-restaurant-border/50 text-white focus:ring-gold h-12 rounded-none">
                                      <SelectValue placeholder="Select occasion" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent className="bg-[#161616] border-restaurant-border text-white">
                                    <SelectItem value="none">None</SelectItem>
                                    <SelectItem value="birthday">Birthday</SelectItem>
                                    <SelectItem value="anniversary">Anniversary</SelectItem>
                                    <SelectItem value="business">Business</SelectItem>
                                    <SelectItem value="casual">Casual</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="requests"
                          render={({ field }) => (
                            <FormItem className="flex-grow">
                              <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">Special Requests</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Dietary requirements, seating preferences..." 
                                  className="bg-[#161616] border-restaurant-border/50 text-white focus-visible:ring-gold rounded-none resize-none min-h-[120px]" 
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage className="text-red-400" />
                            </FormItem>
                          )}
                        />

                        <Button type="submit" className="w-full bg-gold text-[#0A0A0A] hover:bg-gold-light rounded-none h-14 font-body uppercase tracking-widest text-sm mt-auto">
                          Next Step
                        </Button>
                      </form>
                    </Form>
                  </AnimateOnScroll>
                )}

                {/* STEP 2: Date & Time */}
                {step === 2 && (
                  <AnimateOnScroll className="h-full flex flex-col">
                    <h2 className="font-display text-3xl text-white mb-8">Date & Time</h2>
                    <div className="grid md:grid-cols-2 gap-8 flex-grow">
                      
                      {/* Left: Calendar & Guests */}
                      <div className="space-y-8">
                        <div>
                          <label className="font-body text-[#A09880] uppercase tracking-wider text-xs block mb-4">Select Date *</label>
                          <div className="bg-[#161616] border border-restaurant-border/50 p-2 flex justify-center">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              disabled={(date) => isPast(addDays(date, 1)) || isMonday(date)}
                              className="text-white"
                              classNames={{
                                day_selected: "bg-gold text-black hover:bg-gold hover:text-black focus:bg-gold focus:text-black",
                                day_today: "bg-restaurant-border text-white",
                              }}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="font-body text-[#A09880] uppercase tracking-wider text-xs block mb-4">Number of Guests *</label>
                          <div className="flex items-center gap-4 bg-[#161616] border border-restaurant-border/50 w-full h-14 px-4 justify-between">
                            <button 
                              onClick={() => setGuests(Math.max(1, guests - 1))}
                              className="w-8 h-8 flex items-center justify-center text-restaurant-muted hover:text-gold transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-display text-2xl text-white">{guests}</span>
                            <button 
                              onClick={() => setGuests(Math.min(20, guests + 1))}
                              className="w-8 h-8 flex items-center justify-center text-restaurant-muted hover:text-gold transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          {guests > 10 && (
                            <p className="text-gold text-xs mt-3 flex items-center gap-2">
                              <Info className="w-3 h-3" /> Please call us for large groups
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Right: Time Slots */}
                      <div className="flex flex-col">
                        <label className="font-body text-[#A09880] uppercase tracking-wider text-xs block mb-4">Select Time *</label>
                        <div className="flex-grow bg-[#161616] border border-restaurant-border/50 p-6">
                          {date ? (
                            <div className="grid grid-cols-2 gap-3">
                              {TIME_SLOTS.map(slot => {
                                const isUnavailable = UNAVAILABLE_SLOTS.includes(slot);
                                const isSelected = time === slot;
                                return (
                                  <button
                                    key={slot}
                                    disabled={isUnavailable}
                                    onClick={() => setTime(slot)}
                                    className={`relative h-12 border transition-all duration-300 font-display text-lg tracking-wider
                                      ${isUnavailable 
                                        ? 'border-restaurant-border/20 text-restaurant-muted/30 cursor-not-allowed bg-black/20' 
                                        : isSelected 
                                          ? 'border-gold bg-gold text-[#0A0A0A]' 
                                          : 'border-restaurant-border/50 text-[#A09880] hover:border-gold/50 hover:text-white'
                                      }`}
                                  >
                                    {slot}
                                    {isUnavailable && <span className="absolute -top-2 -right-2 bg-restaurant-border text-xs px-1.5 py-0.5 rounded-sm">Full</span>}
                                  </button>
                                );
                              })}
                            </div>
                          ) : (
                            <div className="h-full flex flex-col items-center justify-center text-restaurant-muted opacity-50">
                              <MousePointerClick className="w-8 h-8 mb-4" />
                              <p className="text-sm font-body">Select a date first.</p>
                            </div>
                          )}
                        </div>
                      </div>

                    </div>
                    
                    <div className="flex gap-4 mt-8">
                      <Button variant="outline" onClick={() => setStep(1)} className="w-1/3 border-gold text-gold hover:bg-gold/10 hover:text-gold rounded-none h-14 font-body uppercase tracking-widest text-sm">
                        Back
                      </Button>
                      <Button onClick={handleStep2Next} className="w-2/3 bg-gold text-[#0A0A0A] hover:bg-gold-light rounded-none h-14 font-body uppercase tracking-widest text-sm">
                        Next Step
                      </Button>
                    </div>
                  </AnimateOnScroll>
                )}

                {/* STEP 3: Confirm */}
                {step === 3 && (
                  <AnimateOnScroll className="h-full flex flex-col items-center">
                    <h2 className="font-display text-3xl text-white mb-8 w-full">Confirm Details</h2>
                    
                    <div className="w-full bg-[#161616] border border-gold/30 p-8 flex-grow">
                      <div className="flex items-center gap-4 mb-6">
                        <SectionLabel>Booking Summary</SectionLabel>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
                        <div>
                          <p className="text-restaurant-faint text-xs uppercase tracking-widest mb-1">Guest</p>
                          <p className="text-white font-display text-xl">{formData.name}</p>
                        </div>
                        <div>
                          <p className="text-restaurant-faint text-xs uppercase tracking-widest mb-1">Contact</p>
                          <p className="text-restaurant-muted text-sm">{formData.phone}</p>
                          <p className="text-restaurant-muted text-sm truncate">{formData.email}</p>
                        </div>
                        <div className="col-span-2 h-[1px] bg-restaurant-border/30" />
                        <div>
                          <p className="text-restaurant-faint text-xs uppercase tracking-widest mb-1">Date</p>
                          <p className="text-white font-display text-xl">{date ? format(date, "EEEE, MMMM do, yyyy") : ''}</p>
                        </div>
                        <div>
                          <p className="text-restaurant-faint text-xs uppercase tracking-widest mb-1">Time & Party</p>
                          <p className="text-gold font-display text-xl">{time} <span className="text-white mx-2">•</span> {guests} Guest{guests > 1 ? 's' : ''}</p>
                        </div>
                        
                        {(formData.occasion !== "none" || formData.requests) && (
                          <>
                            <div className="col-span-2 h-[1px] bg-restaurant-border/30" />
                            <div className="col-span-2">
                              <p className="text-restaurant-faint text-xs uppercase tracking-widest mb-1">Notes</p>
                              {formData.occasion !== "none" && <p className="text-gold mb-1 capitalize">🎉 {formData.occasion}</p>}
                              {formData.requests && <p className="text-restaurant-muted text-sm italic">"{formData.requests}"</p>}
                            </div>
                          </>
                        )}
                      </div>

                      <div className="bg-restaurant-bg border border-restaurant-border/30 p-4 flex gap-3 text-sm text-[#A09880] font-light">
                        <Info className="w-5 h-5 shrink-0 text-gold" />
                        <p>Free cancellation up to 24 hours before your reservation. Dress code implies smart casual attire.</p>
                      </div>
                    </div>

                    <div className="flex gap-4 mt-8 w-full">
                      <Button variant="outline" onClick={() => setStep(2)} disabled={isSubmitting} className="w-1/3 border-gold text-gold hover:bg-gold/10 hover:text-gold rounded-none h-14 font-body uppercase tracking-widest text-sm">
                        Edit
                      </Button>
                      <Button onClick={handleConfirmReservation} disabled={isSubmitting} className="w-2/3 bg-gold text-[#0A0A0A] hover:bg-gold-light rounded-none h-14 font-body uppercase tracking-widest text-sm relative">
                        {isSubmitting ? (
                          <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin absolute" />
                        ) : (
                          "Confirm Reservation ✓"
                        )}
                      </Button>
                    </div>
                  </AnimateOnScroll>
                )}
              </div>
            </div>

            {/* RIGHT: INFO SIDEBAR */}
            <aside className="hidden lg:block space-y-8">
              <div className="sticky top-24">
                
                {/* Info Card */}
                <div className="bg-[#161616] border border-[rgba(201,168,76,0.15)] rounded-sm p-8 shadow-xl mb-6">
                  <SectionLabel>Restaurant Info</SectionLabel>
                  <div className="w-12 h-[1px] bg-gold mb-8 mt-4" />
                  
                  <div className="space-y-8">
                    <div className="flex gap-4">
                      <MapPin className="w-5 h-5 text-gold shrink-0 mt-1" />
                      <div>
                        <p className="font-body text-white font-medium mb-1">Address</p>
                        <p className="font-body text-restaurant-muted text-sm font-light leading-relaxed mb-3">
                          {restaurantData.address}
                        </p>
                        <a href="https://maps.google.com/?q=123+Gulshan+Avenue,+Dhaka" target="_blank" rel="noopener noreferrer" className="text-gold text-xs uppercase tracking-widest hover:underline hover:underline-offset-4">View on Map →</a>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Phone className="w-5 h-5 text-gold shrink-0 mt-1" />
                      <div>
                        <p className="font-body text-white font-medium mb-1">Phone</p>
                        <a href={`tel:${restaurantData.phone.replace(/[^0-9+]/g, '')}`} className="font-body text-[#A09880] text-sm hover:text-white transition-colors">
                          {restaurantData.phone}
                        </a>
                        <p className="text-restaurant-faint text-[10px] uppercase tracking-wide mt-1">
                          Call to reserve for 10+ guests
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Clock className="w-5 h-5 text-gold shrink-0 mt-1" />
                      <div className="w-full">
                        <p className="font-body text-white font-medium mb-2">Opening Hours</p>
                        <ul className="space-y-2 text-sm text-[#A09880] font-light w-full">
                          {restaurantData.businessHours.slice(0, 3).map((bh, i) => (
                            <li key={i} className="flex justify-between w-full border-b border-restaurant-border/20 pb-1">
                              <span>{bh.day}</span>
                              <span className={bh.isClosed ? "text-red-400" : "text-white"}>
                                {bh.isClosed ? "Closed" : `${bh.openTime} - ${bh.closeTime}`}
                              </span>
                            </li>
                          ))}
                          <li className="text-xs text-restaurant-muted italic pt-1">Mondays Closed.</li>
                        </ul>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <CreditCard className="w-5 h-5 text-gold shrink-0 mt-1" />
                      <div>
                        <p className="font-body text-white font-medium mb-2">Accepted Payments</p>
                        <div className="flex flex-wrap gap-2">
                          {["Visa", "Mastercard", "Amex", "Cash"].map(p => (
                            <Badge key={p} variant="outline" className="border-restaurant-border text-restaurant-muted rounded-sm text-[10px] font-normal uppercase py-0.5 px-2">
                              {p}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dress Code Note */}
                <div className="bg-gold/5 border border-gold/20 rounded-sm p-6 mb-6">
                  <p className="font-body text-[#A09880] text-sm leading-relaxed flex gap-3">
                    <span className="text-xl">👔</span>
                    <span>
                      <strong className="text-white block mb-1">Smart Casual dress code required.</strong>
                      No shorts, athletic wear, or open-toed shoes for gentlemen after 7 PM.
                    </span>
                  </p>
                </div>

                {/* Cancellation Policy */}
                <div className="bg-[#111111] border border-restaurant-border/30 rounded-sm p-6">
                  <p className="font-body text-restaurant-muted text-xs leading-relaxed flex gap-3">
                    <Info className="w-4 h-4 text-restaurant-faint shrink-0 mt-0.5" />
                    <span>
                      Cancellations made less than 24 hours before the reservation time may incur a BDT 1,000 per person holding fee.
                    </span>
                  </p>
                </div>

              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 3: PRIVATE DINING OPTION */}
      <section className="bg-[#111111] overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <AnimateOnScroll className="relative h-[400px] lg:h-auto">
            <Image src={galleryData[3]?.url || ""} alt="Private Dining" fill className="object-cover" />
          </AnimateOnScroll>
          
          <AnimateOnScroll className="p-10 md:p-20 lg:p-24 flex flex-col justify-center border-l border-restaurant-border/20">
            <SectionLabel>Private Dining</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl text-white mb-6">
              "Host Your Special<br />Occasion"
            </h2>
            <div className="w-16 h-[2px] bg-gold mb-8" />
            
            <p className="font-body font-light text-[#A09880] text-lg leading-relaxed mb-10">
              Perfect for birthdays, anniversaries, corporate events, and intimate gatherings. Our private dining room seats up to 30 guests comfortably in a completely isolated and acoustically refined environment.
            </p>
            
            <ul className="space-y-4 mb-12 font-body text-[#A09880] font-light">
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-gold rounded-full" /> Dedicated service team</li>
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-gold rounded-full" /> Custom menu planning with Chef</li>
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-gold rounded-full" /> Integrated AV equipment</li>
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-gold rounded-full" /> Floral & décor coordination</li>
            </ul>
            
            <Link href="mailto:events@lamaison.com" className="font-body text-gold uppercase tracking-widest text-sm font-medium hover:text-white transition-colors w-fit border-b border-gold hover:border-white pb-1">
              Enquire About Private Dining →
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* SECTION 4: FAQ */}
      <section className="py-[120px] bg-[#0A0A0A] border-y border-restaurant-border/20">
        <div className="container mx-auto px-4 max-w-3xl">
          <AnimateOnScroll className="text-center mb-16">
            <SectionLabel>Questions</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl text-white mt-4">Frequently Asked</h2>
          </AnimateOnScroll>

          <AnimateOnScroll>
            <Accordion className="w-full space-y-4">
              {[
                {q: "Can I modify my reservation after booking?", a: "Yes, you can modify your reservation details up to 24 hours before your booking time by calling us directly or using the link in your confirmation email."},
                {q: "Do you accommodate dietary restrictions?", a: "Absolutely. Our Chef can accommodate vegan, gluten-free, and most severe allergies with 24 hours advance notice. Please include this in the 'Special Requests' block when booking."},
                {q: "Is there parking available?", a: "We offer complimentary secure valet parking for all dining guests directly at our main entrance."},
                {q: "What is the dress code?", a: "We enforce a smart casual dress code. For gentlemen, collared shirts and closed-toe shoes are required. Athletic wear, shorts, and flip-flops are not permitted in the dining room."},
                {q: "Do you have a children's menu?", a: "While we do not have a dedicated children's menu, our kitchen is happy to prepare simplified dishes upon request for our younger guests."},
                {q: "Can I bring my own cake for a celebration?", a: "Yes, you may bring your own cake. A cakeage fee of BDT 1,000 applies. Alternatively, our pastry team can create a custom cake with 48 hours notice."}
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-[#111111] border border-restaurant-border/30 px-6 rounded-sm">
                  <AccordionTrigger className="font-display text-xl text-white hover:text-gold hover:no-underline text-left py-6">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="font-body text-[#A09880] font-light leading-relaxed pb-6 text-base">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Success Modal */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="bg-[#111111] border border-gold/30 text-center sm:max-w-md p-8 pt-12">
          <DialogHeader>
            <div className="mx-auto w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mb-6">
              <Check className="w-8 h-8 text-gold" />
            </div>
            <DialogTitle className="font-display text-3xl text-white text-center">Reservation Confirmed!</DialogTitle>
            <DialogDescription className="font-body font-light text-[#A09880] text-center text-base pt-4">
              We look forward to hosting you on<br />
              <strong className="text-gold font-normal">
                {date ? format(date, "EEEE, MMMM do") : ''} at {time}
              </strong>.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-restaurant-muted text-sm font-light">
              A confirmation has been sent to<br />
              <span className="text-white">{formData.email}</span>
            </p>
          </div>
          <DialogFooter className="sm:justify-center flex-col sm:flex-col gap-3 mt-4">
            <Button className="w-full bg-gold text-black hover:bg-gold-light rounded-none h-12">
              Add to Calendar
            </Button>
            <Button variant="outline" onClick={() => window.location.href = "/"} className="w-full border-restaurant-border text-restaurant-muted hover:text-white rounded-none h-12">
              Back to Home
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
