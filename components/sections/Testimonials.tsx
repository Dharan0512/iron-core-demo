"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Quote, Star } from "lucide-react";
import Image from "next/image";

const TESTIMONIALS = [
  {
    name: "Alex Rivera",
    role: "Elite Member",
    image: "https://images.unsplash.com/photo-1541944743827-e04bb64ca638?q=80&w=1974&auto=format&fit=crop",
    content: "The trainers here are legendary. I've been training for 5 years and I've never seen progress like I have at IronCore. The community keeps me accountable.",
    stars: 5,
  },
  {
    name: "Sarah Chen",
    role: "Fitness Enthusiast",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop",
    content: "Clean, professional, and well-equipped. The 24/7 access is a game-changer for my busy schedule. Highly recommended if you're serious about results.",
    stars: 5,
  },
  {
    name: "Michael Ross",
    role: "Powerlifter",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1970&auto=format&fit=crop",
    content: "Best lifting environment in the city. The equipment is top-tier and the atmosphere is pure focus. No distractions, just hard work.",
    stars: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-32 bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Member Results"
          subtitle="Social Proof"
          description="Hear from the people who have transformed their lives with us."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col gap-6 relative p-8">
                <Quote className="absolute top-6 right-6 w-10 h-10 text-accent opacity-10" />
                
                <div className="flex gap-1">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>

                <p className="text-muted-foreground italic leading-relaxed flex-grow">
                  &quot;{testimonial.content}&quot;
                </p>

                <div className="flex items-center gap-4 pt-6 border-t border-zinc-800">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-accent/20">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-bold uppercase tracking-tight text-white">{testimonial.name}</h4>
                    <p className="text-xs text-accent uppercase font-bold tracking-widest">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
