"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { toast } from "sonner";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/button";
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

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(1, "Please select a subject"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(500, "Message cannot exceed 500 characters"),
});

type ContactValues = z.infer<typeof contactSchema>;

export default function ContactForm() {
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

  // const onSubmit = async (data: ContactValues) => {
  //   setIsSubmitting(true);
  //   // Simulate API call
  //   await new Promise(resolve => setTimeout(resolve, 1500));

  //   toast.success("Message sent successfully! We'll get back to you within 24 hours.");
  //   form.reset();
  //   setIsSubmitting(false);
  // };
  const onSubmit = async (data: ContactValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success("Message sent and saved! We'll get back to you soon.");
        form.reset();
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch (error) {
      toast.error("Connection failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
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
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs">
                  Subject *
                </FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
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
                  <FormLabel className="font-body text-[#A09880] uppercase tracking-wider text-xs block mb-0">
                    Message *
                  </FormLabel>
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

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gold text-[#0A0A0A] hover:bg-gold-light rounded-none h-14 font-body uppercase tracking-widest text-sm mt-8 transition-colors relative"
          >
            {isSubmitting ? (
              <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin absolute" />
            ) : (
              "Send Message →"
            )}
          </Button>
        </form>
      </Form>
    </AnimateOnScroll>
  );
}
