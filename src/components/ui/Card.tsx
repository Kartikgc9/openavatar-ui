"use client";

/**
 * Card — base surface with optional 3D tilt on hover (perspective transform toward cursor).
 */

import { cn } from "@/lib/utils";
import { useRef, type CSSProperties, type ReactNode, type MouseEvent } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  hover?: boolean;
}

export function Card({ children, className, style, hover = false }: CardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    el.style.transform  = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-3px)`;
    el.style.transition = "transform 0.08s ease";
    el.style.boxShadow  = "0 20px 60px rgba(59,130,246,0.12), 0 4px 20px rgba(0,0,0,0.06)";
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform  = "perspective(700px) rotateY(0deg) rotateX(0deg) translateY(0px)";
    el.style.transition = "transform 0.45s cubic-bezier(0.22,1,0.36,1), box-shadow 0.45s ease";
    el.style.boxShadow  = "";
  };

  return (
    <div
      ref={ref}
      style={{ ...style, transformStyle: "preserve-3d", willChange: hover ? "transform" : undefined }}
      className={cn("glass-card rounded-2xl", hover && "cursor-default", className)}
      onMouseMove={hover ? onMove : undefined}
      onMouseLeave={hover ? onLeave : undefined}
    >
      {children}
    </div>
  );
}
