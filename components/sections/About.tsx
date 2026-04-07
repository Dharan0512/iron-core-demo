"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Check, Dumbbell } from "lucide-react";
import Image from "next/image";

const FEATURES = [
  {
    icon: <Dumbbell className="w-6 h-6" />,
    title: "Expert Trainers",
    description: "Certified professionals dedicated to your fitness journey.",
  },
  {
    icon: <Dumbbell className="w-6 h-6" />,
    title: "Modern Equipment",
    description: "State-of-the-art machines and free weights for all levels.",
  },
  {
    icon: <Dumbbell className="w-6 h-6" />,
    title: "24/7 Access",
    description: "Train on your terms, any time of the day or night.",
  },
  {
    icon: <Dumbbell className="w-6 h-6" />,
    title: "Proven Results",
    description: "Thousands of success stories from our dedicated members.",
  },
];

export function About() {
  return (
    <section id="about" className="py-32 relative bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left Side: Images */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-12 overflow-hidden rounded-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop"
                alt="Gym Feature 1"
                width={500}
                height={500}
                className="object-cover h-[400px] hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="overflow-hidden rounded-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop"
                alt="Gym Feature 2"
                width={500}
                height={500}
                className="object-cover h-[400px] hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>
          {/* Experience Badge */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-black p-10 rounded-full flex flex-col items-center justify-center text-center shadow-2xl border-4 border-black">
            <span className="text-4xl font-black leading-none">10+</span>
            <span className="text-xs font-bold uppercase tracking-tighter">Years of <br /> Excellence</span>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="flex flex-col gap-8">
          <SectionHeading
            title="Beyond The Limits"
            subtitle="Who We Are"
            align="left"
            className="mb-6"
          />

          <p className="text-muted-foreground text-lg leading-relaxed">
            IronCore isn&apos;t just a gym; it&apos;s a powerhouse of transformation. We provide the environment, the tools, and the community you need to break through plateau and reach your peak performance.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 my-4">
            {FEATURES.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="bg-zinc-900 p-3 rounded-lg text-accent border border-zinc-800">
                  {feature.icon}
                </div>
                <div className="flex flex-col gap-1">
                  <h4 className="font-bold uppercase tracking-tight text-white">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground leading-snug">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 bg-accent/5 rounded-2xl border border-accent/10 mt-4"
          >
            <div className="flex items-center gap-4 text-accent">
              <Check className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm italic font-medium text-white italic">
                &quot;We don&apos;t just build muscle; we build character.&quot; — Founder
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
