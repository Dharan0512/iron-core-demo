"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Check, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    name: "Standard",
    price: "₹999",
    period: "/month",
    description: "Perfect for casual gym-goers",
    features: [
      "Access to all gym equipment",
      "Locker room and showers",
      "24/7 Access (Standard)",
      "Free initial consultation",
    ],
    popular: false,
  },
  {
    name: "Premium",
    price: "₹1,999",
    period: "/month",
    description: "Most popular choice for results",
    features: [
      "Everything in Standard",
      "Personalized workout plan",
      "Nutrition guide",
      "Unlimited group classes",
      "Guest access (2 days/month)",
    ],
    popular: true,
  },
  {
    name: "Elite",
    price: "₹2,999",
    period: "/month",
    description: "Unparalleled training experience",
    features: [
      "Everything in Premium",
      "Weekly PT sessions",
      "Priority equipment access",
      "Spa and recovery zone",
      "Unlimited guest access",
    ],
    popular: false,
  },
];

export function Membership() {
  return (
    <section id="membership" className="py-32 bg-background relative overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[size:40px_40px]" />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          title="Ready to Start?"
          subtitle="Membership Plans"
          description="Choose the plan that fits your lifestyle and goals."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {PLANS.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                variant={plan.popular ? "accent" : "default"}
                className={cn(
                  "h-full flex flex-col relative overflow-hidden",
                  plan.popular && "scale-105 border-accent/40 shadow-2xl shadow-accent/10 md:-translate-y-2"
                )}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-accent text-black px-4 py-1 text-[10px] font-black uppercase tracking-widest -rotate-0 rounded-bl-xl">
                    Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-xl font-black uppercase italic tracking-wider mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black">{plan.price}</span>
                    <span className="text-muted-foreground text-sm">{plan.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                <div className="flex-grow">
                  <ul className="flex flex-col gap-4 text-sm mb-12">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex gap-3 items-start">
                        <Check className="w-5 h-5 text-accent flex-shrink-0" />
                        <span className="text-zinc-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant={plan.popular ? "accent" : "outline"}
                  size="lg"
                  className="w-full mt-auto group"
                >
                  Join Now
                  <Phone className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-muted-foreground text-xs mt-12">
          *All plans require a one-time signup fee of ₹499. Prices subject to local taxes.
        </p>
      </div>
    </section>
  );
}
