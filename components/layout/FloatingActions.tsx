"use client";

import { MessageCircle, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export function FloatingActions() {
  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/9940238132" // Placeholder
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "bg-[#25D366] text-white p-4 rounded-full shadow-2xl transition-all duration-300",
          "hover:scale-110 active:scale-95 group relative",
        )}
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-black/80 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat on WhatsApp
        </span>
      </a>

      {/* Call Button (Only visible/primary on mobile) */}
      <a
        href="tel:+1234567890" // Placeholder
        className={cn(
          "bg-white text-black p-4 rounded-full shadow-2xl transition-all duration-300",
          "hover:scale-110 active:scale-95 group relative border border-zinc-200",
        )}
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-black/80 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Call Us Now
        </span>
      </a>
    </div>
  );
}
