"use client";

/**
 * SectionReveal — wraps a section in a scroll-triggered Framer Motion reveal.
 * Supports direction (up / left / right) + optional stagger delay.
 */

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionRevealProps {
  children: ReactNode;
  direction?: "up" | "left" | "right";
  delay?: number;
  className?: string;
}

export function SectionReveal({
  children,
  direction = "up",
  delay = 0,
  className,
}: SectionRevealProps) {
  const initial =
    direction === "up"    ? { opacity: 0, y: 48, filter: "blur(6px)" } :
    direction === "left"  ? { opacity: 0, x: -48, filter: "blur(4px)" } :
                            { opacity: 0, x:  48, filter: "blur(4px)" };

  const animate = direction === "up"
    ? { opacity: 1, y: 0, filter: "blur(0px)" }
    : { opacity: 1, x: 0, filter: "blur(0px)" };

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
