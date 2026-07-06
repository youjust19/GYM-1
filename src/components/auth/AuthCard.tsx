import { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function AuthCard({
  title,
  subtitle,
  children,
  footer,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  title: string;
  subtitle?: string;
  footer?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-white/10 bg-charcoal/50 backdrop-blur-xl shadow-[0_0_60px_rgba(57,255,20,0.08)] p-8",
        className
      )}
      {...props}
    >
      <h1 className="font-display text-2xl uppercase tracking-tight text-white text-center">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 text-center text-sm text-white/50">{subtitle}</p>
      )}
      <div className="mt-8">{children}</div>
      {footer && (
        <div className="mt-8 pt-6 border-t border-white/10 text-center text-sm text-white/50">
          {footer}
        </div>
      )}
    </div>
  );
}
