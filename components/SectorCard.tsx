"use client";

import { motion, type Variants } from "framer-motion";

interface SectorCardProps {
  icon: string;
  name: string;
  description: string;
  accent: "red" | "green";
}

const ACCENT_LEFT_BORDER: Record<SectorCardProps["accent"], string> = {
  red: "border-l-brand-red",
  green: "border-l-brand-green",
};

const REST_BORDER = "rgba(0,0,0,0.07)";
const HOVER_BORDER = "rgba(193,39,45,0.3)";

const cardVariants: Variants = {
  rest: {
    y: 0,
    boxShadow: "0 20px 60px rgba(193,39,45,0)",
    borderTopColor: REST_BORDER,
    borderRightColor: REST_BORDER,
    borderBottomColor: REST_BORDER,
  },
  hover: {
    y: -8,
    boxShadow: "0 20px 60px rgba(193,39,45,0.12)",
    borderTopColor: HOVER_BORDER,
    borderRightColor: HOVER_BORDER,
    borderBottomColor: HOVER_BORDER,
  },
};

const linkVariants: Variants = {
  rest: { opacity: 0, x: -8 },
  hover: { opacity: 1, x: 0 },
};

export function SectorCard({ icon, name, description, accent }: SectorCardProps) {
  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={cardVariants}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`relative h-full rounded-xl border-t border-r border-b border-l-[3px] bg-white p-8 ${ACCENT_LEFT_BORDER[accent]}`}
    >
      <span className="text-5xl">{icon}</span>
      <h3 className="mt-5 font-display text-xl font-bold text-brand-black md:text-[22px]">
        {name}
      </h3>
      <p className="mt-2 text-sm text-brand-black/60">{description}</p>
      <motion.span
        variants={linkVariants}
        transition={{ duration: 0.2 }}
        className="mt-4 inline-block text-sm font-bold text-brand-red"
      >
        Stellen ansehen →
      </motion.span>
    </motion.div>
  );
}
