"use client";

import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    question: "Do you offer personal training?",
    answer: "Yes, we have a team of certified personal trainers who specialize in weight loss, muscle gain, powerlifting, and recovery. You can book a free initial consultation as part of your premium membership.",
  },
  {
    question: "Is there a long-term commitment?",
    answer: "We offer both month-to-month and annual plans. For our annual plans, you can save up to 20% compared to the monthly rate. We also offer a 7-day money-back guarantee if you're not satisfied.",
  },
  {
    question: "Do you have locker and shower facilities?",
    answer: "Absolutely. We pride ourselves on having clean, modern locker rooms, showers, and safe storage for all our members. All lockers are electronic and easy to use.",
  },
  {
    question: "Can I bring a guest with me?",
    answer: "Our Premium and Elite plans include guest passes. Premium members get 2 guest passes per month, and Elite members enjoy unlimited guest access (one guest at a time).",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-3xl">
        <SectionHeading
          title="Common Questions"
          subtitle="FAQ"
          description="Everything you need to know about getting started with us."
        />

        <div className="flex flex-col gap-4 mt-12">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="border border-zinc-800 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-zinc-900 transition-colors"
                >
                  <span className="font-bold uppercase tracking-tight italic">{faq.question}</span>
                  <div className={cn("p-1.5 rounded-full transition-all", isOpen ? "bg-accent text-black rotate-180" : "bg-zinc-800 text-white")}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="p-6 pt-0 text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
