import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import { resultsStats } from "@/data/content";

export default function Results() {
  return (
    <section className="relative w-full bg-charcoal py-32 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.4em] text-neon">
            Section 5 — Results
          </span>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tight text-white mt-4 mb-16">
            Proven at Every Level
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {resultsStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div className="flex flex-col items-center gap-2">
                <div className="font-display text-4xl md:text-6xl text-neon drop-shadow-[0_0_20px_rgba(57,255,20,0.4)]">
                  <Counter value={stat.value} decimals={stat.decimals ?? 0} />
                  {stat.suffix}
                </div>
                <span className="font-mono text-xs uppercase tracking-widest text-white/50 text-center">
                  {stat.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
