/**
 * Badge — small pill for tags, status indicators, and labels
 *
 * Colors:
 *   blue   — electric blue tint  (default)
 *   purple — violet tint
 *   cyan   — teal tint
 */

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  color?: "blue" | "purple" | "cyan";
  className?: string;
}

const colorClasses = {
  blue: "text-accent-blue-400 border-accent-blue-500/30 bg-accent-blue-500/10",
  purple: "text-accent-purple-400 border-accent-purple-500/30 bg-accent-purple-500/10",
  cyan: "text-accent-cyan-400 border-accent-cyan-500/30 bg-accent-cyan-500/10",
};

export function Badge({ children, color = "blue", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1",
        "text-xs font-medium tracking-wide",
        "border rounded-full px-2.5 py-0.5",
        colorClasses[color],
        className
      )}
    >
      {children}
    </span>
  );
}
