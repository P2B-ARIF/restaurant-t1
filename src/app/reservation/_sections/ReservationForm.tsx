"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { addDays, format, isMonday, isPast } from "date-fns";
import { Check, Clock, CreditCard, Info, MapPin, Minus, MousePointerClick, Phone, Plus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { toast } from "sonner";

import { galleryData } from "@/data/gallery";
import { restaurantData } from "@/data/restaurant";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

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

const UNAVAILABLE_SLOTS = ["13:00", "20:00"];

interface ReservationFormProps {
  formData: Partial<Step1Values>;
  setFormData: (data: Partial<Step1Values>) => void;
  step: number;
  setStep: (step: number) => void;
}

export default function ReservationForm({ formData, setFormData, step, setStep }: ReservationFormProps) {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState<string>("");
  const [guests, setGuests] = useState<number>(2);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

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
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setShowSuccess(true);
  };

  return (
    <div className="min-w-0">
      {/* Step Indicator */}
      <div className="flex items-center justify-between relative mb-12 max-w-md mx-auto">
        <div className="absolute top-4 left-0 right-0 h-[2px] bg-restaurant-border z-0" />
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
            <span className={`text-xs font-body uppercase tracking-widest transition-colors
              ${step >= s.num ? 'text-white' : 'text-restaurant-muted'}`}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Step 1: Personal Details */}
      {step === 1 && (
        <AnimateOnScroll>
          <div className="bg-[#111111] p-10 lg:p-14 border border-restaurant-border/20 shadow-2xl">
            <h2 className="font-display text-3xl text-white mb-8">Your Details</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onStep1Submit)} className="space-y-6">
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
                        <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">Email *</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" type="email" className="bg-[#161616] border-restaurant-border/50 text-white focus-visible:ring-gold h-12 rounded-none" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">Phone *</FormLabel>
                      <FormControl>
                        <Input placeholder="+880 1XXX XXXXXX" className="bg-[#161616] border-restaurant-border/50 text-white focus-visible:ring-gold h-12 rounded-none" {...field} />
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
                      <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">Occasion</FormLabel>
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
                          <SelectItem value="date">Date Night</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="requests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">Special Requests</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Any dietary restrictions or special requirements?"
                          className="bg-[#161616] border-restaurant-border/50 text-white focus-visible:ring-gold rounded-none resize-none min-h-[120px]"
                          maxLength={500}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full bg-gold text-black hover:bg-gold-light rounded-none h-14 font-body uppercase tracking-widest text-sm mt-8">
                  Continue to Date Selection →
                </Button>
              </form>
            </Form>
          </div>
        </AnimateOnScroll>
      )}

      {/* Step 2: Date & Time Selection */}
      {step === 2 && (
        <AnimateOnScroll>
          <div className="bg-[#111111] p-10 lg:p-14 border border-restaurant-border/20 shadow-2xl">
            <h2 className="font-display text-3xl text-white mb-8">Select Date & Time</h2>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Calendar */}
              <div>
                <h3 className="font-body text-white mb-4">Choose Date</h3>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  disabled={(date) => isPast(date) || isMonday(date)}
                  className="bg-[#161616] border-restaurant-border text-white rounded-none"
                />
                <p className="text-xs text-restaurant-muted mt-4">
                  <Info className="w-3 h-3 inline mr-1" />
                  We're closed on Mondays. Book at least 24 hours in advance.
                </p>
              </div>

              {/* Time Selection */}
              <div>
                <h3 className="font-body text-white mb-4">Choose Time</h3>
                <div className="grid grid-cols-2 gap-3">
                  {TIME_SLOTS.map((slot) => (
                    <Button
                      key={slot}
                      type="button"
                      variant={time === slot ? "default" : "outline"}
                      disabled={UNAVAILABLE_SLOTS.includes(slot)}
                      onClick={() => setTime(slot)}
                      className={`h-12 rounded-none font-body ${
                        time === slot 
                          ? "bg-gold text-black" 
                          : UNAVAILABLE_SLOTS.includes(slot)
                          ? "bg-[#0A0A0A] text-restaurant-muted cursor-not-allowed"
                          : "bg-[#161616] border-restaurant-border text-white hover:border-gold"
                      }`}
                    >
                      {slot}
                      {UNAVAILABLE_SLOTS.includes(slot) && <span className="ml-2 text-xs">(Unavailable)</span>}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Guest Count */}
            <div className="mt-8">
              <h3 className="font-body text-white mb-4">Number of Guests</h3>
              <div className="flex items-center gap-4">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  disabled={guests <= 1}
                  className="bg-[#161616] border-restaurant-border text-white hover:border-gold rounded-none"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="font-display text-2xl text-white w-16 text-center">{guests}</span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setGuests(Math.min(10, guests + 1))}
                  disabled={guests >= 10}
                  className="bg-[#161616] border-restaurant-border text-white hover:border-gold rounded-none"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1 bg-[#161616] border-restaurant-border text-white hover:border-gold rounded-none h-14"
              >
                ← Back
              </Button>
              <Button
                type="button"
                onClick={handleStep2Next}
                className="flex-1 bg-gold text-black hover:bg-gold-light rounded-none h-14 font-body uppercase tracking-widest text-sm"
              >
                Continue to Confirmation →
              </Button>
            </div>
          </div>
        </AnimateOnScroll>
      )}

      {/* Step 3: Confirmation */}
      {step === 3 && !showSuccess && (
        <AnimateOnScroll>
          <div className="bg-[#111111] p-10 lg:p-14 border border-restaurant-border/20 shadow-2xl">
            <h2 className="font-display text-3xl text-white mb-8">Confirm Your Reservation</h2>
            
            <div className="space-y-6 mb-8">
              <div className="border-b border-restaurant-border/20 pb-4">
                <h3 className="font-body text-gold uppercase tracking-widest text-xs mb-2">Personal Details</h3>
                <p className="text-white">{formData.name}</p>
                <p className="text-restaurant-muted">{formData.email}</p>
                <p className="text-restaurant-muted">{formData.phone}</p>
                {formData.occasion && formData.occasion !== "none" && (
                  <p className="text-restaurant-muted">Occasion: {formData.occasion}</p>
                )}
              </div>

              <div className="border-b border-restaurant-border/20 pb-4">
                <h3 className="font-body text-gold uppercase tracking-widest text-xs mb-2">Reservation Details</h3>
                <p className="text-white">Date: {date && format(date, "EEEE, MMMM d, yyyy")}</p>
                <p className="text-white">Time: {time}</p>
                <p className="text-white">Guests: {guests}</p>
              </div>

              {formData.requests && (
                <div className="border-b border-restaurant-border/20 pb-4">
                  <h3 className="font-body text-gold uppercase tracking-widest text-xs mb-2">Special Requests</h3>
                  <p className="text-restaurant-muted">{formData.requests}</p>
                </div>
              )}
            </div>

            <div className="bg-[#161616] p-6 border border-restaurant-border/20">
              <h4 className="font-body text-gold mb-4">Important Information</h4>
              <ul className="space-y-2 text-sm text-restaurant-muted">
                <li>• Please arrive 10 minutes before your reservation time</li>
                <li>• We'll hold your table for 15 minutes</li>
                <li>• Cancellations must be made at least 4 hours in advance</li>
                <li>• For parties of 6 or more, a credit card is required</li>
              </ul>
            </div>

            <div className="flex gap-4 mt-8">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(2)}
                className="flex-1 bg-[#161616] border-restaurant-border text-white hover:border-gold rounded-none h-14"
              >
                ← Back
              </Button>
              <Button
                type="button"
                onClick={handleConfirmReservation}
                disabled={isSubmitting}
                className="flex-1 bg-gold text-black hover:bg-gold-light rounded-none h-14 font-body uppercase tracking-widest text-sm"
              >
                {isSubmitting ? "Processing..." : "Confirm Reservation"}
              </Button>
            </div>
          </div>
        </AnimateOnScroll>
      )}

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="bg-[#161616] border-restaurant-border text-white">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-gold">Reservation Confirmed!</DialogTitle>
            <DialogDescription className="text-restaurant-muted">
              Your table has been successfully reserved. We've sent a confirmation email to {formData.email}.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="bg-[#0A0A0A] p-4 rounded-sm border border-restaurant-border/20">
              <p className="text-white font-medium mb-2">Reservation Details:</p>
              <p className="text-restaurant-muted text-sm">
                {date && format(date, "EEEE, MMMM d, yyyy")} at {time}
              </p>
              <p className="text-restaurant-muted text-sm">
                Table for {guests} guests
              </p>
              <p className="text-restaurant-muted text-sm">
                Under name: {formData.name}
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button 
              onClick={() => window.location.href = "/"} 
              className="w-full bg-gold text-black hover:bg-gold-light rounded-none h-12"
            >
              Return to Homepage
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
