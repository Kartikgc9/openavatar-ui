"use client";

import { useScroll, useSpring, motion } from "framer-motion";

/** Thin gradient progress bar fixed at the very top of the viewport */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      style={{
        scaleX,
        transformOrigin: "0%",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "3px",
        background: "linear-gradient(90deg, #3B82F6 0%, #7C3AED 50%, #06B6D4 100%)",
        zIndex: 9999,
      }}
    />
  );
}
