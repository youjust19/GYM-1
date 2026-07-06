"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { placeholderImg } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

const LINES = ["Beyond Gyms.", "Beyond Fitness.", "Beyond Aging."];

export default function FutureOfFitness() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=200%",
        pin: true,
        scrub: 1,
      });

      // Camera push-through effect on the background plate.
      gsap.to(bgRef.current, {
        scale: 1.35,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 1,
        },
      });

      linesRef.current.forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `top+=${i * 33}% top`,
              end: `top+=${i * 33 + 25}% top`,
              scrub: 1,
            },
          }
        );
      });

      return () => st.kill();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-black">
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center scale-100"
        style={{ backgroundImage: `url(${placeholderImg("axxora-future-club", 1920, 1080)})` }}
      />
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center gap-4 px-6">
        {LINES.map((line, i) => (
          <div
            key={line}
            ref={(el) => {
              if (el) linesRef.current[i] = el;
            }}
            className="font-display text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-white text-center opacity-0"
          >
            {line.split(" ")[0]}{" "}
            <span className="text-neon">{line.split(" ").slice(1).join(" ")}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
