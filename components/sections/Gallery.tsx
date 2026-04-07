"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";
import { Plus } from "lucide-react";

const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop",
    alt: "Main training area",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1574673139055-66774653a992?q=80&w=2069&auto=format&fit=crop",
    alt: "Cardio machines",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1594737625785-a2bad332ff03?q=80&w=2070&auto=format&fit=crop",
    alt: "Free weights section",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
    alt: "Professional trainer",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=2026&auto=format&fit=crop",
    alt: "Yoga studio",
    span: "col-span-1 row-span-1",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-32 bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Inside IronCore"
          subtitle="Our Facility"
          description="A glimpse into the environment where champions are forged."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 auto-rows-[200px] md:auto-rows-[250px]">
          {IMAGES.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={image.span + " relative group cursor-pointer overflow-hidden rounded-2xl"}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                <div className="p-3 bg-accent rounded-full text-black scale-0 group-hover:scale-100 transition-transform duration-300">
                  <Plus className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
