"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym Background"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl flex flex-col gap-8"
        >
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 px-4 py-2 rounded-full w-fit">
            <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-accent">Join the elite</span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black italic uppercase leading-[0.95] tracking-tight">
            Transform <br />
            <span className="text-accent stroke-text">Your Body</span> <br />
            Today
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Every drop of sweat is a step closer to your goals. Join IronCore Gym and unlock your true potential with professional coaching and premium equipment.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Button variant="accent" size="lg" className="group">
              Join via WhatsApp
              <Phone className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
            </Button>
            <Button variant="outline" size="lg">
              Call Now
              <Phone className="ml-2 w-4 h-4" />
            </Button>
          </div>

          <div className="flex items-center gap-8 mt-4 pt-8 border-t border-zinc-800">
            <div>
              <p className="text-2xl font-bold">500+</p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">Members</p>
            </div>
            <div>
              <p className="text-2xl font-bold">15+</p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">Trainers</p>
            </div>
            <div>
              <p className="text-2xl font-bold">24/7</p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">Access</p>
            </div>
          </div>
        </motion.div>

        {/* Decorative Element for Desktop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="hidden md:flex justify-end relative"
        >
          <div className="relative aspect-[4/5] w-[450px] rounded-3xl overflow-hidden border border-zinc-800 rotate-3 transition-transform hover:rotate-0 duration-700 shadow-2xl shadow-accent/10">
            <Image
              src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop"
              alt="Trainer Workout"
              fill
              className="object-cover"
            />
          </div>
          {/* Accent Box */}
          <div className="absolute -bottom-6 -left-6 bg-accent p-8 rounded-2xl -rotate-6 hidden lg:block">
            <p className="text-black font-black text-4xl uppercase italic leading-none">NO PAIN<br/>NO GAIN</p>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-0.5 h-12 bg-gradient-to-b from-accent to-transparent" />
      </div>
    </section>
  );
}
