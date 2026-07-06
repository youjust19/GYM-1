"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experienceServices, placeholderImg } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function AxxoraExperience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const scrollAmount = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -scrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${scrollAmount}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-charcoal"
    >
      <div className="absolute top-16 left-0 right-0 z-10 text-center px-6">
        <span className="font-mono text-xs uppercase tracking-[0.4em] text-neon">
          Section 2
        </span>
        <h2 className="font-display text-3xl md:text-5xl uppercase tracking-tight text-white mt-3">
          The AXXORA Experience
        </h2>
      </div>

      <div ref={trackRef} className="flex h-full items-center gap-8 pl-[8vw] pr-[8vw] will-change-transform">
        {experienceServices.map((service) => (
          <div
            key={service.title}
            className="relative flex-shrink-0 w-[70vw] md:w-[32vw] h-[60vh] rounded-2xl overflow-hidden border border-white/10 group"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${placeholderImg(service.seed, 900, 1100)})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-display text-xl md:text-2xl text-white uppercase">
                {service.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
