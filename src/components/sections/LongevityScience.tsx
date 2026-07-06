"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "@/components/ui/Reveal";
import { scienceCallouts, longevityPillars } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

const EcosystemOrbs = dynamic(() => import("@/components/three/EcosystemOrbs"), {
  ssr: false,
});

export default function LongevityScience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="science"
      ref={sectionRef}
      className="relative min-h-[160vh] w-full bg-black overflow-hidden"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-6">
        <div className="absolute inset-0 opacity-90">
          <EcosystemOrbs progressRef={progressRef} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none" />

        <div className="relative z-10 text-center max-w-3xl">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.4em] text-neon">
              Section 3 — Longevity Science
            </span>
            <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tight text-white mt-4">
              One Unified Longevity Ecosystem
            </h2>
          </Reveal>

          <div className="mt-10 flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
            {scienceCallouts.map((item) => (
              <span
                key={item}
                className="font-mono text-[11px] uppercase tracking-widest text-white/70 border border-white/15 rounded-full px-4 py-2 bg-white/5 backdrop-blur-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 pb-32">
        <Reveal>
          <h3 className="font-mono text-xs uppercase tracking-[0.4em] text-white/40 mb-6 text-center">
            The Longevity Pillars
          </h3>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {longevityPillars.map((pillar, i) => (
            <Reveal key={pillar} delay={i * 0.03}>
              <div className="border border-white/10 rounded-xl px-4 py-5 text-center bg-charcoal/40 hover:border-neon/40 transition-colors">
                <span className="text-sm text-white/80">{pillar}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
