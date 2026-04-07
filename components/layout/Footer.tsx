import Link from "next/link";
import { Dumbbell, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-20">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1 flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-accent p-2 rounded-lg group-hover:rotate-12 transition-transform shadow-lg shadow-accent/20">
              <Dumbbell className="w-6 h-6 text-black" />
            </div>
            <span className="text-xl font-black uppercase tracking-tighter italic">
              IRON<span className="text-accent">CORE</span>
            </span>
          </Link>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Unleash your inner athlete at IronCore. Premium equipment, expert trainers, and a community built on results.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 rounded-full bg-zinc-900 hover:bg-accent hover:text-black transition-all">
              <Dumbbell className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 rounded-full bg-zinc-900 hover:bg-accent hover:text-black transition-all">
              <Dumbbell className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 rounded-full bg-zinc-900 hover:bg-accent hover:text-black transition-all">
              <Dumbbell className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase mb-6 tracking-wider">Quick Links</h4>
          <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
            <li><Link href="#about" className="hover:text-accent transition-colors">About Us</Link></li>
            <li><Link href="#programs" className="hover:text-accent transition-colors">Programs</Link></li>
            <li><Link href="#membership" className="hover:text-accent transition-colors">Memberships</Link></li>
            <li><Link href="#gallery" className="hover:text-accent transition-colors">Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase mb-6 tracking-wider">Contact Us</h4>
          <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
            <li className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-accent" />
              123 Fitness Ave, Muscle City, MC 54321
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-accent" />
              +1 (123) 456-7890
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-accent" />
              hello@ironcore.gym
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase mb-6 tracking-wider">Opening Hours</h4>
          <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
            <li className="flex justify-between">
              <span>Monday - Friday</span>
              <span className="text-white">5:00 AM - 11:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Saturday</span>
              <span className="text-white">6:00 AM - 9:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sunday</span>
              <span className="text-white">7:00 AM - 5:00 PM</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-20 pt-8 border-t border-zinc-900 text-center text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} IronCore Gym. All rights reserved. Designed for excellence.</p>
      </div>
    </footer>
  );
}
