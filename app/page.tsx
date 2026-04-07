import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Membership } from "@/components/sections/Membership";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden">
      <Hero />
      <div id="about">
        <About />
      </div>
      <div id="programs">
        {/* Gallery can serve as programs showcase */}
        <Gallery />
      </div>
      <div id="membership">
        <Membership />
      </div>
      <Testimonials />
      <FAQ />
      <div id="contact">
        <Contact />
      </div>
    </main>
  );
}
