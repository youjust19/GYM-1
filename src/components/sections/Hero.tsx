"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { siteMeta } from "@/data/content";

const DNAHelix = dynamic(() => import("@/components/three/DNAHelix"), {
  ssr: false,
});

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-matte-black flex items-center justify-center">
      {/* Cinematic 3D background — replace with /public/videos/hero.mp4 for a real Higgsfield cinematic clip */}
      <div className="absolute inset-0 opacity-80">
        <DNAHelix />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black pointer-events-none" />
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-mono text-xs md:text-sm uppercase tracking-[0.4em] text-neon mb-6"
        >
          {siteMeta.subheading}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-7xl md:text-8xl uppercase tracking-tight text-white leading-[0.95]"
        >
          Fitness in
          <br />
          My <span className="text-neon drop-shadow-[0_0_25px_rgba(57,255,20,0.6)]">DNA</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-8 max-w-xl text-white/60 text-sm md:text-base"
        >
          {siteMeta.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="mt-10"
        >
          <Button variant="primary">Book Your Longevity Assessment</Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-neon to-transparent"
        />
      </motion.div>
    </section>
  );
}
