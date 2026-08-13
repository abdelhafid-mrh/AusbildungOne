"use client";

import { motion, type Variants } from "framer-motion";

interface ApplyButtonProps {
  href: string;
  large?: boolean;
  className?: string;
}

const overlayVariants: Variants = {
  rest: { scaleX: 0 },
  hover: { scaleX: 1 },
};

const textVariants: Variants = {
  rest: { color: "#C1272D" },
  hover: { color: "#ffffff" },
};

/** Outlined red pill that swipe-fills red on hover; text flips to white. */
export function ApplyButton({ href, large = false, className = "" }: ApplyButtonProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial="rest"
      whileHover="hover"
      animate="rest"
      className={`relative block w-full overflow-hidden rounded-lg border-[1.5px] border-brand-red text-center font-semibold ${
        large ? "py-4 text-base" : "py-3 text-sm"
      } ${className}`}
    >
      <motion.span
        variants={overlayVariants}
        transition={{ duration: 0.25, ease: [0.65, 0, 0.35, 1] }}
        style={{ originX: 0 }}
        className="absolute inset-0 bg-brand-red"
        aria-hidden="true"
      />
      <motion.span variants={textVariants} transition={{ duration: 0.25 }} className="relative">
        Jetzt bewerben →
      </motion.span>
    </motion.a>
  );
}
