/**
 * SectionLabel — eyebrow pill label displayed above section headlines
 *
 * Example: "How It Works" or "Capabilities" rendered as a small
 * blue-tinted uppercase pill before an <h2>.
 */

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionLabelProps {
  children: ReactNode;
  className?: string;
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.18em] uppercase",
        "text-accent-blue-400 border border-accent-blue-500/25 bg-accent-blue-500/10",
        "px-3.5 py-1.5 rounded-full mb-5",
        className
      )}
    >
      <span className="w-1 h-1 rounded-full bg-accent-blue-400 opacity-80" aria-hidden="true" />
      {children}
    </span>
  );
}
