import { siteMeta } from "@/data/content";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black px-6 md:px-12 py-16">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="font-display text-4xl md:text-6xl tracking-tight text-white">
          AXX<span className="text-neon">O</span>RA
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-white/40">
              Club
            </span>
            <a href="#experience" className="text-white/70 hover:text-neon transition-colors">Experience</a>
            <a href="#science" className="text-white/70 hover:text-neon transition-colors">Science</a>
            <a href="#tour" className="text-white/70 hover:text-neon transition-colors">Club Tour</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-white/40">
              Membership
            </span>
            <a href="#membership" className="text-white/70 hover:text-neon transition-colors">Plans</a>
            <a href="#franchise" className="text-white/70 hover:text-neon transition-colors">Franchise</a>
            <a href="#investor" className="text-white/70 hover:text-neon transition-colors">Investors</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-white/40">
              Contact
            </span>
            <a href="mailto:hello@axxora.fit" className="text-white/70 hover:text-neon transition-colors">
              hello@axxora.fit
            </a>
            <span className="text-white/70">Bengaluru, India</span>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-white/40">
              Follow
            </span>
            <span className="text-white/70">Instagram</span>
            <span className="text-white/70">LinkedIn</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-8 border-t border-white/10 text-xs font-mono text-white/40 uppercase tracking-widest">
          <span>&copy; {new Date().getFullYear()} {siteMeta.name}. {siteMeta.tagline}.</span>
          <span>India&apos;s First Longevity Club</span>
        </div>
      </div>
    </footer>
  );
}
