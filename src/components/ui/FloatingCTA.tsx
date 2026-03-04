"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

/** Floating pill CTA that appears after scrolling 600px past the hero */
export function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-8 right-6 z-[60]"
          initial={{ opacity: 0, scale: 0.85, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 16 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        >
          <Link href="#early-access">
            <motion.div
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-white shadow-2xl shimmer"
              style={{
                background: "linear-gradient(135deg, #3B82F6 0%, #7C3AED 60%, #06B6D4 100%)",
                boxShadow: "0 8px 32px rgba(124,58,237,0.45), 0 2px 8px rgba(0,0,0,0.20)",
              }}
            >
              Create Your Avatar
            </motion.div>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
