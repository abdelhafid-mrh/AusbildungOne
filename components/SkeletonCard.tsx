"use client";

import { motion } from "framer-motion";

/** Placeholder card shown while the job list is loading; pulses in and out. */
export function SkeletonCard() {
  return (
    <motion.div
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      className="rounded-[14px] border border-black/[0.07] bg-white p-6"
    >
      <div className="h-[52px] w-[52px] rounded-full bg-brand-black/10" />
      <div className="mt-4 h-2.5 w-24 rounded bg-brand-black/10" />
      <div className="mt-3 h-4 w-4/5 rounded bg-brand-black/10" />
      <div className="mt-2 h-4 w-3/5 rounded bg-brand-black/10" />
      <div className="mt-6 h-11 w-full rounded-lg bg-brand-black/5" />
    </motion.div>
  );
}
