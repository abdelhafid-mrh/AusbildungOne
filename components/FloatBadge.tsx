"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface FloatBadgeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** A small pill that gently floats up and down in an endless loop. */
export function FloatBadge({ children, className = "", delay = 0 }: FloatBadgeProps) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay }}
      className={`absolute select-none whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold shadow-lg ${className}`}
    >
      {children}
    </motion.div>
  );
}
