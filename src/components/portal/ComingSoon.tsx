import { Construction } from "lucide-react";

export default function ComingSoon({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center gap-4 py-24 border border-dashed border-white/10 rounded-2xl">
      <Construction className="text-neon" size={32} />
      <h1 className="font-display text-2xl uppercase tracking-tight text-white">{title}</h1>
      {description && <p className="max-w-md text-sm text-white/50">{description}</p>}
      <span className="font-mono text-[10px] uppercase tracking-widest text-white/30">
        Coming in a future phase
      </span>
    </div>
  );
}
