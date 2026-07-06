import Reveal from "@/components/ui/Reveal";
import { investorKpis } from "@/data/content";

export default function InvestorStory() {
  return (
    <section id="investor" className="relative w-full bg-black py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.4em] text-neon">
            Section 8 — Investor Story
          </span>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tight text-white mt-4">
            The Longevity Market Opportunity
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {investorKpis.map((kpi, i) => (
            <Reveal key={kpi.label} delay={i * 0.1}>
              <div className="border border-white/10 rounded-2xl p-8 bg-charcoal/40 h-full flex flex-col gap-3">
                <span className="font-display text-3xl md:text-4xl text-neon">{kpi.value}</span>
                <span className="font-mono text-xs uppercase tracking-widest text-white/50">
                  {kpi.label}
                </span>
                <p className="text-white/50 text-sm mt-2">{kpi.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
