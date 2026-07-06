"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function FinalCTA() {
  return (
    <section className="relative h-screen w-full bg-black flex flex-col items-center justify-center px-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.08),transparent_60%)]"
      />
      <div className="absolute inset-0 noise-overlay pointer-events-none opacity-40" />

      <div className="relative z-10 text-center flex flex-col items-center">
        <h2 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-white leading-tight">
          Live Longer. <span className="text-neon">Perform Better.</span>
          <br />
          Age Smarter.
        </h2>

        <div className="mt-12 flex flex-col sm:flex-row gap-4">
          <Button variant="primary">Join AXXORA</Button>
          <Button variant="outline">Own an AXXORA Franchise</Button>
        </div>
      </div>
    </section>
  );
}
