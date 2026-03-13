"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { format, isPast } from "date-fns";
import { Check, Info, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { toast } from "sonner";
import type { SRestaurantInfo } from "@/types/sanity";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const step1Schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(11, "Valid phone number required"),
  occasion: z.string().optional(),
  requests: z.string().max(500).optional(),
});

type Step1Values = z.infer<typeof step1Schema>;

interface ReservationFormProps {
  info: SRestaurantInfo;
}

export default function ReservationForm({ info }: ReservationFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<Step1Values>>({});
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

  // const handleConfirmReservation = async () => {
  //   setIsSubmitting(true);
  //   await new Promise(resolve => setTimeout(resolve, 1500));
  //   setIsSubmitting(false);
  //   setShowSuccess(true);
  // };
  const handleConfirmReservation = async () => {
    const lastSub = localStorage.getItem("last_reservation");
    if (lastSub) {
      const hoursPast =
        (new Date().getTime() - parseInt(lastSub)) / (1000 * 60 * 60);
      if (hoursPast < 24) {
        toast.error("You can only reserve once a day.");
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          date: date ? format(date, "yyyy-MM-dd") : "",
          time,
          guests,
        }),
      });

      if (response.ok) {
        setShowSuccess(true);
        localStorage.setItem(
          "last_reservation",
          new Date().getTime().toString(),
        );
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch (error) {
      toast.error("Failed to connect to the server.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="min-w-0">
      {/* Step Indicator */}
      <div className="flex items-center justify-between relative mb-12 max-w-md mx-auto">
        <div className="absolute top-4 left-0 right-0 h-[2px] bg-restaurant-border z-0" />
        <div
          className="absolute top-4 left-0 h-[2px] bg-gold z-0 transition-all duration-500"
          style={{ width: step === 1 ? "0%" : step === 2 ? "50%" : "100%" }}
        />
        {[
          { num: 1, label: "Details" },
          { num: 2, label: "Date" },
          { num: 3, label: "Confirm" },
        ].map((s) => (
          <div
            key={s.num}
            className="relative z-10 flex flex-col items-center gap-3 bg-restaurant-bg px-2"
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-display text-sm custom-transition
              ${step > s.num ? "bg-gold text-black" : step === s.num ? "bg-gold text-black outline outline-2 outline-offset-4 outline-gold/50" : "bg-[#161616] border border-restaurant-border text-restaurant-muted"}`}
            >
              {step > s.num ? <Check className="w-4 h-4" /> : s.num}
            </div>
            <span
              className={`text-xs font-body uppercase tracking-widest transition-colors
              ${step >= s.num ? "text-white" : "text-restaurant-muted"}`}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {step === 1 && (
        <AnimateOnScroll>
          <div className="bg-[#111111] p-10 lg:p-14 border border-restaurant-border/20 shadow-2xl">
            <h2 className="font-display text-3xl text-white mb-8">
              Your Details
            </h2>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onStep1Submit)}
                className="space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">
                          Full Name *
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="John Doe"
                            className="bg-[#161616] border-restaurant-border/50 text-white focus-visible:ring-gold h-12 rounded-none"
                            {...field}
                          />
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
                        <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">
                          Email *
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="john@example.com"
                            type="email"
                            className="bg-[#161616] border-restaurant-border/50 text-white focus-visible:ring-gold h-12 rounded-none"
                            {...field}
                          />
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
                      <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">
                        Phone *
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="+880 1XXX XXXXXX"
                          className="bg-[#161616] border-restaurant-border/50 text-white focus-visible:ring-gold h-12 rounded-none"
                          {...field}
                        />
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
                      <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">
                        Occasion
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="bg-[#161616] border-restaurant-border/50 text-white focus:ring-gold h-12 rounded-none">
                            <SelectValue placeholder="Select occasion" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-[#161616] border-restaurant-border text-white">
                          <SelectItem value="none">None</SelectItem>
                          <SelectItem value="birthday">Birthday</SelectItem>
                          <SelectItem value="anniversary">
                            Anniversary
                          </SelectItem>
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
                      <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">
                        Special Requests
                      </FormLabel>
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
                <Button
                  type="submit"
                  className="w-full bg-gold text-black hover:bg-gold-light rounded-none h-14 font-body uppercase tracking-widest text-sm mt-8"
                >
                  Continue to Date Selection →
                </Button>
              </form>
            </Form>
          </div>
        </AnimateOnScroll>
      )}

      {step === 2 && (
        <AnimateOnScroll>
          <div className="bg-[#111111] p-10 lg:p-14 border border-restaurant-border/20 shadow-2xl">
            <h2 className="font-display text-3xl text-white mb-8">
              Select Date & Time
            </h2>
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h3 className="font-body text-white mb-4">Choose Date</h3>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  disabled={(date) =>
                    isPast(date) ||
                    info.closedDays?.includes(format(date, "EEEE"))
                  }
                  className="bg-[#161616] border-restaurant-border text-white rounded-none"
                />
                <p className="text-xs text-restaurant-muted mt-4">
                  <Info className="w-3 h-3 inline mr-1" />
                  We are closed on {info.closedDays?.join(", ") || "Mondays"}.
                </p>
              </div>
              <div>
                <h3 className="font-body text-white mb-4">Choose Time</h3>
                <div className="grid grid-cols-2 gap-3">
                  {info.availableTimeSlots?.map((slot) => (
                    <Button
                      key={slot}
                      type="button"
                      variant={time === slot ? "default" : "outline"}
                      onClick={() => setTime(slot)}
                      className={`h-12 rounded-none font-body ${
                        time === slot
                          ? "bg-gold text-black"
                          : "bg-[#161616] border-restaurant-border text-white hover:border-gold"
                      }`}
                    >
                      {slot}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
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
                <span className="font-display text-2xl text-white w-16 text-center">
                  {guests}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setGuests(Math.min(20, guests + 1))}
                  disabled={guests >= 20}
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

      {step === 3 && !showSuccess && (
        <AnimateOnScroll>
          <div className="bg-[#111111] p-10 lg:p-14 border border-restaurant-border/20 shadow-2xl">
            <h2 className="font-display text-3xl text-white mb-8">
              Confirm Your Reservation
            </h2>
            <div className="space-y-6 mb-8">
              <div className="border-b border-restaurant-border/20 pb-4">
                <h3 className="font-body text-gold uppercase tracking-widest text-xs mb-2">
                  Personal Details
                </h3>
                <p className="text-white">{formData.name}</p>
                <p className="text-restaurant-muted">{formData.email}</p>
                <p className="text-restaurant-muted">{formData.phone}</p>
              </div>
              <div className="border-b border-restaurant-border/20 pb-4">
                <h3 className="font-body text-gold uppercase tracking-widest text-xs mb-2">
                  Reservation Details
                </h3>
                <p className="text-white">
                  Date: {date && format(date, "EEEE, MMMM d, yyyy")}
                </p>
                <p className="text-white">Time: {time}</p>
                <p className="text-white">Guests: {guests}</p>
              </div>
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

      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="bg-[#161616] border-restaurant-border text-white rounded-none">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-gold">
              Reservation Confirmed!
            </DialogTitle>
            <DialogDescription className="text-restaurant-muted">
              Your table has been successfully reserved. We've sent a
              confirmation email to {formData.email}.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="bg-[#0A0A0A] p-4 rounded-sm border border-restaurant-border/20 text-sm">
              <p className="text-white font-medium mb-1">
                {date && format(date, "EEEE, MMMM d, yyyy")} at {time}
              </p>
              <p className="text-restaurant-muted">Table for {guests} guests</p>
            </div>
          </div>
          <DialogFooter>
            <Button
              onClick={() => (window.location.href = "/")}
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
