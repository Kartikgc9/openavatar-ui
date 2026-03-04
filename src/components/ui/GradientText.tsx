/**
 * GradientText — headline text with the blue→purple→cyan gradient
 *
 * Usage:
 *   <GradientText as="h1">Your Intelligent Digital Self.</GradientText>
 *   <GradientText as="span" className="text-5xl">Infinite Scale.</GradientText>
 *
 * Defaults to <span> so it can be embedded inside larger headings.
 */

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type GradientTextElement = "h1" | "h2" | "h3" | "span" | "p";

interface GradientTextProps {
  children: ReactNode;
  as?: GradientTextElement;
  className?: string;
}

export function GradientText({
  children,
  as: Tag = "span",
  className,
}: GradientTextProps) {
  return (
    <Tag
      className={cn(
        "text-gradient",
        className
      )}
    >
      {children}
    </Tag>
  );
}
