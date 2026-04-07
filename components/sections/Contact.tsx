"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Phone, Dumbbell, Map, Clock1, SendHorizontal } from "lucide-react";
import { Card } from "@/components/ui/Card";

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left Side: Contact Info */}
        <div className="flex flex-col gap-10">
          <SectionHeading
            title="Get In Touch"
            subtitle="Contact"
            align="left"
            description="Have a question or want to book a tour? We're here to help."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <Card className="flex flex-col gap-4 p-8 border-accent/10">
              <div className="p-3 bg-zinc-800 rounded-lg text-accent w-fit">
                <Map className="w-6 h-6" />
              </div>
              <h4 className="font-bold uppercase tracking-tight text-white mt-2">Location</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                123 Fitness Ave, Muscle City,<br />
                MC 54321, United States
              </p>
              <a href="#" className="text-xs font-bold uppercase tracking-widest text-accent mt-2 hover:underline">Get Directions</a>
            </Card>

            <Card className="flex flex-col gap-4 p-8 border-accent/10">
              <div className="p-3 bg-zinc-800 rounded-lg text-accent w-fit">
                <Clock1 className="w-6 h-6" />
              </div>
              <h4 className="font-bold uppercase tracking-tight text-white mt-2">Opening Hours</h4>
              <ul className="text-sm text-muted-foreground flex flex-col gap-2 leading-relaxed">
                <li className="flex justify-between"><span>Mon-Fri</span> <span className="text-white">5AM-11PM</span></li>
                <li className="flex justify-between"><span>Sat</span> <span className="text-white">6AM-9PM</span></li>
                <li className="flex justify-between"><span>Sun</span> <span className="text-white">7AM-5PM</span></li>
              </ul>
            </Card>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Button variant="accent" size="lg" className="w-full sm:w-auto px-10 group">
              WhatsApp
              <Phone className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto px-10 group border-zinc-700">
              Call Now
              <Phone className="ml-2 w-4 h-4 group-hover:scale-110 transition-transform" />
            </Button>
          </div>
        </div>

        {/* Right Side: Simple Inline Map / Contact Form Placeholder */}
        <div className="relative h-[600px] w-full rounded-3xl overflow-hidden grayscale brightness-50 group hover:grayscale-0 hover:brightness-100 transition-all duration-700">
          {/* Using a static placeholder image for the map area */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126927.28014528186!2d-73.9892186!3d40.7484405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1712411234567!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade" 
            className="grayscale opacity-60 hover:opacity-100 transition-opacity"
          />
        </div>
      </div>
    </section>
  );
}
