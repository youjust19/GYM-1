"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { Button } from "@/components/ui/button";
import { membershipTiers } from "@/data/content";
import { cn } from "@/lib/utils";

export default function Membership() {
  return (
    <section id="membership" className="relative w-full bg-black py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 noise-overlay pointer-events-none opacity-40" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <Reveal className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.4em] text-neon">
            Section 4 — Membership Experience
          </span>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tight text-white mt-4">
            A Luxury Built Around You
          </h2>
        </Reveal>

        <div className="flex justify-center mb-20">
          <motion.div
            initial={{ rotateY: -25, opacity: 0 }}
            whileInView={{ rotateY: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: "preserve-3d", perspective: 1200 }}
            className="w-[320px] h-[200px] md:w-[420px] md:h-[260px] rounded-2xl bg-gradient-to-br from-charcoal via-black to-black border border-neon/30 shadow-[0_0_60px_rgba(57,255,20,0.15)] flex flex-col justify-between p-8"
          >
            <span className="font-display text-lg tracking-widest text-white">AXXORA</span>
            <div className="flex justify-between items-end">
              <span className="font-mono text-xs uppercase tracking-widest text-white/50">
                Founding Member
              </span>
              <span className="text-neon font-mono text-xs">DNA-0001</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {membershipTiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.1}>
              <div
                className={cn(
                  "relative flex flex-col h-full rounded-2xl border p-8 bg-charcoal/40 transition-all",
                  tier.featured
                    ? "border-neon shadow-[0_0_40px_rgba(57,255,20,0.15)] scale-[1.03]"
                    : "border-white/10"
                )}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-widest bg-neon text-black px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-xl uppercase text-white">{tier.name}</h3>
                <div className="mt-4 mb-6">
                  <span className="text-3xl font-display text-white">{tier.price}</span>
                  <span className="text-white/40 text-sm ml-1">{tier.period}</span>
                </div>
                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="text-white/60 text-sm flex items-start gap-2">
                      <span className="text-neon mt-0.5">•</span>
                      {perk}
                    </li>
                  ))}
                </ul>
                <Button variant={tier.featured ? "primary" : "outline"} className="w-full">
                  Choose Plan
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
