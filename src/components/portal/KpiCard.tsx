import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function KpiCard({
  label,
  value,
  icon: Icon,
  trend,
  accent = false,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  accent?: boolean;
}) {
  return (
    <Card className={cn(accent && "border-neon/30 shadow-[0_0_30px_rgba(57,255,20,0.1)]")}>
      <CardContent className="flex flex-col gap-3 !pt-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
            {label}
          </span>
          <Icon size={16} className={cn("text-white/30", accent && "text-neon")} />
        </div>
        <span className="font-display text-3xl text-white">{value}</span>
        {trend && <span className="text-xs text-white/40">{trend}</span>}
      </CardContent>
    </Card>
  );
}
