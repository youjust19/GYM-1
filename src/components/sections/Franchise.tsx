import Reveal from "@/components/ui/Reveal";
import { Button } from "@/components/ui/button";
import { franchiseHighlights } from "@/data/content";

export default function Franchise() {
  return (
    <section id="franchise" className="relative w-full bg-charcoal py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 noise-overlay pointer-events-none opacity-30" />
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.4em] text-neon">
            Section 7 — Franchise Opportunity
          </span>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tight text-white mt-4 mb-14">
            Own the Future of Fitness
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14 text-left max-w-2xl mx-auto">
          {franchiseHighlights.map((item, i) => (
            <Reveal key={item} delay={i * 0.08}>
              <div className="flex items-center gap-3 border border-white/10 rounded-xl px-5 py-4 bg-black/30">
                <span className="text-neon text-lg">✔</span>
                <span className="text-white/80 text-sm">{item}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <Button variant="primary">Own an AXXORA Franchise</Button>
        </Reveal>
      </div>
    </section>
  );
}
