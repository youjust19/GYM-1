import { LabelHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "font-mono text-[11px] uppercase tracking-widest text-white/50",
        className
      )}
      {...props}
    />
  )
);
Label.displayName = "Label";

export { Label };
