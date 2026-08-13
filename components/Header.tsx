"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/Logo";

const NAV_LINKS: { href: string; label: string }[] = [
  { href: "/jobs", label: "Jobs" },
  { href: "/#how", label: "Wie es funktioniert" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Flag stripe */}
      <div className="flex h-1 w-full" aria-hidden="true">
        <div className="w-1/2 bg-brand-green" />
        <div className="w-1/2 bg-brand-red" />
      </div>

      <div className="border-b border-brand-red/10 bg-brand-cream/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[60px] max-w-7xl items-center justify-between px-4 lg:h-[68px] lg:px-10">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo size={36} />
            <span className="font-display text-lg font-bold text-brand-black">
              AusbildungOne
              <span className="text-brand-red">.</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-brand-black/70 transition-colors hover:text-brand-red"
              >
                {link.label}
              </Link>
            ))}
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/jobs"
                className="rounded-full bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-red/20 transition-shadow duration-300 hover:shadow-lg hover:shadow-brand-red/40"
              >
                Jobs durchsuchen →
              </Link>
            </motion.div>
          </nav>

          <button
            type="button"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative z-50 h-5 w-6 lg:hidden"
          >
            <motion.span
              className="absolute left-0 top-0 h-0.5 w-full rounded-full bg-brand-black"
              animate={{ rotate: open ? 45 : 0, y: open ? 9 : 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            />
            <motion.span
              className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 rounded-full bg-brand-black"
              animate={{ opacity: open ? 0 : 1 }}
              transition={{ duration: 0.15 }}
            />
            <motion.span
              className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-brand-black"
              animate={{ rotate: open ? -45 : 0, y: open ? -9 : 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[60px] z-40 bg-brand-cream lg:hidden"
          >
            <nav className="flex flex-col items-center gap-8 pt-16">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-2xl font-bold text-brand-black"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
              >
                <Link
                  href="/jobs"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-brand-red px-6 py-3 text-base font-semibold text-white"
                >
                  Jobs durchsuchen →
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
