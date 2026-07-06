"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { clubTourRooms, placeholderImg } from "@/data/content";

export default function ClubTour() {
  const [active, setActive] = useState(0);

  return (
    <section id="tour" className="relative w-full bg-black py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.4em] text-neon">
            Section 6 — Club Tour
          </span>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tight text-white mt-4">
            Walk Through AXXORA
          </h2>
        </Reveal>

        <div className="relative h-[55vh] md:h-[65vh] rounded-3xl overflow-hidden border border-white/10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${placeholderImg(clubTourRooms[active].seed, 1600, 1000)})` }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none" />
          <div className="absolute bottom-8 left-8">
            <span className="font-display text-2xl md:text-3xl text-white uppercase">
              {clubTourRooms[active].name}
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {clubTourRooms.map((room, i) => (
            <button
              key={room.name}
              onClick={() => setActive(i)}
              className={`font-mono text-[11px] uppercase tracking-widest px-4 py-2 rounded-full border transition-colors ${
                active === i
                  ? "border-neon text-neon bg-neon/10"
                  : "border-white/15 text-white/50 hover:text-white hover:border-white/40"
              }`}
            >
              {room.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
