"use client";

import Image from "next/image";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { MapPin, Phone, Mail, Instagram, Facebook, CalendarDays, PartyPopper, Camera } from "lucide-react";

import { restaurantData } from "@/data/restaurant";
import { galleryData } from "@/data/gallery";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message must be at least 10 characters").max(500, "Message cannot exceed 500 characters"),
});

type ContactValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const messageValue = form.watch("message");

  const onSubmit = async (data: ContactValues) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    toast.success("Message sent! We'll reply within 24 hours.", {
      className: "bg-[#161616] border-gold/30 text-white font-body",
    });
    form.reset();
  };

  return (
    <div className="bg-restaurant-bg min-h-screen pt-20">
      
      {/* SECTION 1: HERO */}
      <section className="relative h-[50vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={galleryData[1]?.url || "/placeholder.jpg"}
            alt="Contact Us"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/40" />
        </div>
        
        <div className="relative z-10 text-center px-4 mt-12 flex flex-col items-center">
          <AnimateOnScroll>
            <SectionLabel>Contact Us</SectionLabel>
            <h1 className="font-display italic text-5xl md:text-6xl lg:text-7xl text-white mt-4 mb-6 drop-shadow-lg">
              "We'd Love to Hear<br />From You"
            </h1>
          </AnimateOnScroll>
        </div>
      </section>

      {/* SECTION 2: CONTACT FORM + INFO */}
      <section className="py-[100px] relative z-20 -mt-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-[55%_45%] gap-8 items-start">
            
            {/* LEFT: FORM */}
            <AnimateOnScroll className="bg-[#111111] p-10 lg:p-14 border border-restaurant-border/20 shadow-2xl relative">
              <h2 className="font-display text-3xl text-white mb-8">Send a Message</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">Subject *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-[#161616] border-restaurant-border/50 text-white focus:ring-gold h-12 rounded-none">
                              <SelectValue placeholder="Select a subject" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-[#161616] border-restaurant-border text-white">
                            <SelectItem value="General">General Inquiry</SelectItem>
                            <SelectItem value="Feedback">Feedback</SelectItem>
                            <SelectItem value="Events">Private Events</SelectItem>
                            <SelectItem value="Press">Press & Media</SelectItem>
                            <SelectItem value="Careers">Careers</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex justify-between items-end mb-2">
                          <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs block mb-0">Message *</FormLabel>
                          <span className="text-xs text-restaurant-muted font-body">
                            {messageValue.length}/500
                          </span>
                        </div>
                        <FormControl>
                          <Textarea 
                            placeholder="How can we help you?" 
                            className="bg-[#161616] border-restaurant-border/50 text-white focus-visible:ring-gold rounded-none resize-none min-h-[160px]" 
                            maxLength={500}
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" disabled={isSubmitting} className="w-full bg-gold text-[#0A0A0A] hover:bg-gold-light rounded-none h-14 font-body uppercase tracking-widest text-sm mt-8 transition-colors relative">
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin absolute" />
                    ) : (
                      "Send Message →"
                    )}
                  </Button>
                </form>
              </Form>
            </AnimateOnScroll>

            {/* RIGHT: INFO CARDS */}
            <div className="space-y-6 lg:mt-12">
              <AnimateOnScroll delay={0.2}>
                <Card className="bg-[#161616] border-restaurant-border/20 rounded-none p-8 flex gap-6 items-start hover:border-gold/30 transition-colors">
                  <div className="w-12 h-12 bg-gold/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-white mb-2">Visit Us</h3>
                    <p className="font-body font-light text-restaurant-muted leading-relaxed mb-4">
                      {restaurantData.address}
                    </p>
                    <p className="font-body text-xs text-[#A09880] uppercase tracking-widest">
                      Monday–Friday: 11:00 AM – 11:00 PM<br/>
                      Closed on Sundays
                    </p>
                  </div>
                </Card>
              </AnimateOnScroll>

              <AnimateOnScroll delay={0.3}>
                <Card className="bg-[#161616] border-restaurant-border/20 rounded-none p-8 flex gap-6 items-start hover:border-gold/30 transition-colors">
                  <div className="w-12 h-12 bg-gold/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-white mb-2">Call Us</h3>
                    <a href={`tel:${restaurantData.phone.replace(/[^0-9+]/g, '')}`} className="font-body font-light text-restaurant-muted hover:text-white transition-colors text-lg mb-2 block">
                      {restaurantData.phone}
                    </a>
                    <p className="font-body text-xs text-[#A09880] uppercase tracking-widest">
                      Available during business hours
                    </p>
                  </div>
                </Card>
              </AnimateOnScroll>

              <AnimateOnScroll delay={0.4}>
                <Card className="bg-[#161616] border-restaurant-border/20 rounded-none p-8 flex gap-6 items-start hover:border-gold/30 transition-colors">
                  <div className="w-12 h-12 bg-gold/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-white mb-2">Email Us</h3>
                    <a href="mailto:hello@lamaison.com" className="font-body font-light text-restaurant-muted hover:text-white transition-colors block mb-1">hello@lamaison.com</a>
                    <a href="mailto:reservations@lamaison.com" className="font-body font-light text-restaurant-muted hover:text-white transition-colors block mb-4">reservations@lamaison.com</a>
                    <p className="font-body text-xs text-[#A09880] uppercase tracking-widest">
                      Reply within 24 hours
                    </p>
                  </div>
                </Card>
              </AnimateOnScroll>

              <AnimateOnScroll delay={0.5}>
                <Card className="bg-[#161616] border-restaurant-border/20 rounded-none p-8 flex flex-col sm:flex-row gap-6 items-center sm:items-start justify-between hover:border-gold/30 transition-colors text-center sm:text-left">
                  <div>
                    <h3 className="font-display text-2xl text-white mb-2">Follow Us</h3>
                    <p className="font-body text-xs text-[#A09880] uppercase tracking-widest mb-4 sm:mb-0">
                      Stay updated with our latest
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-restaurant-border flex items-center justify-center text-restaurant-muted hover:text-gold hover:border-gold transition-all duration-300">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-restaurant-border flex items-center justify-center text-restaurant-muted hover:text-gold hover:border-gold transition-all duration-300">
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a href="https://tripadvisor.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-restaurant-border flex text-xs font-display items-center justify-center text-restaurant-muted hover:text-gold hover:border-gold transition-all duration-300">
                      TA
                    </a>
                  </div>
                </Card>
              </AnimateOnScroll>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: MAP */}
      <section className="relative w-full h-[450px] border-y border-gold/20">
        <iframe
          src={restaurantData.mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0, filter: "grayscale(100%) invert(85%) contrast(95%)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0"
        />
        {/* Overlay to prevent scroll trapping on hover */}
        <div className="absolute inset-0 bg-transparent pointer-events-none" />
      </section>

      {/* SECTION 4: DEPARTMENTS CARDS */}
      <section className="py-[120px] bg-[#0A0A0A]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            
            <AnimateOnScroll delay={0.1}>
              <div className="border border-restaurant-border/20 p-10 text-center hover:bg-[#111111] transition-colors h-full flex flex-col items-center">
                <div className="w-16 h-16 bg-gold/5 rounded-full flex items-center justify-center mb-6">
                  <CalendarDays className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-display text-2xl text-white mb-4">Reservations</h3>
                <p className="font-body font-light text-restaurant-muted mb-6 flex-grow">
                  For immediate bookings or modifications to existing reservations.
                </p>
                <div className="space-y-2">
                  <p className="font-body text-sm font-medium text-white">Call/book online</p>
                  <a href="/reservation" className="text-gold text-xs uppercase tracking-widest hover:underline hover:underline-offset-4 font-body block">Book Now →</a>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.2}>
              <div className="border border-restaurant-border/20 p-10 text-center hover:bg-[#111111] transition-colors h-full flex flex-col items-center">
                <div className="w-16 h-16 bg-gold/5 rounded-full flex items-center justify-center mb-6">
                  <PartyPopper className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-display text-2xl text-white mb-4">Private Events</h3>
                <p className="font-body font-light text-restaurant-muted mb-6 flex-grow">
                  Host your next corporate dinner, birthday, or anniversary with us.
                </p>
                <div className="space-y-2">
                  <p className="font-body text-sm font-medium text-white">events@lamaison.com</p>
                  <a href="mailto:events@lamaison.com" className="text-gold text-xs uppercase tracking-widest hover:underline hover:underline-offset-4 font-body block">Enquire →</a>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.3}>
              <div className="border border-restaurant-border/20 p-10 text-center hover:bg-[#111111] transition-colors h-full flex flex-col items-center">
                <div className="w-16 h-16 bg-gold/5 rounded-full flex items-center justify-center mb-6">
                  <Camera className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-display text-2xl text-white mb-4">Press & Media</h3>
                <p className="font-body font-light text-restaurant-muted mb-6 flex-grow">
                  For press inquiries, high-res images, and media features.
                </p>
                <div className="space-y-2">
                  <p className="font-body text-sm font-medium text-white">press@lamaison.com</p>
                  <a href="mailto:press@lamaison.com" className="text-gold text-xs uppercase tracking-widest hover:underline hover:underline-offset-4 font-body block">Contact PR →</a>
                </div>
              </div>
            </AnimateOnScroll>

          </div>
        </div>
      </section>

    </div>
  );
}
