"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Opens its contents like a window when scrolled into view: the frame
 * expands from an inset, rounded panel to full bleed while the footage
 * inside settles from a slight zoom.
 */
export default function VideoReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: "inset(10% 8% 10% 8% round 2.5rem)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0rem)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.6, ease }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.18, opacity: 0.4 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 2, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
