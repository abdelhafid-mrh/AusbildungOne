"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Logo } from "@/components/Logo";
import { FadeUp } from "@/components/FadeUp";
import { ZelligePattern } from "@/components/ZelligePattern";
import { SectionLabel } from "@/components/SectionLabel";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { FloatBadge } from "@/components/FloatBadge";
import { StepCard } from "@/components/StepCard";
import { SectorCard } from "@/components/SectorCard";

const STATS: { value: number; label: string }[] = [
  { value: 142, label: "AUSBILDUNGSSTELLEN" },
  { value: 89, label: "VISA-FREUNDLICH" },
  { value: 23, label: "HEUTE NEU" },
  { value: 31, label: "MIT 0 BEWERBERN" },
];

const STEPS: {
  number: string;
  icon: string;
  title: string;
  description: string;
  accent: "red" | "green";
}[] = [
  {
    number: "01",
    icon: "🔍",
    title: "Stelle finden",
    description:
      "Durchsuche hunderte Ausbildungsstellen in Pflege, Technik, IT, Handwerk und mehr.",
    accent: "red",
  },
  {
    number: "02",
    icon: "📋",
    title: "Direkt bewerben",
    description:
      "Klicke auf Jetzt bewerben und bewirb dich direkt auf der Website des Unternehmens.",
    accent: "green",
  },
  {
    number: "03",
    icon: "🚀",
    title: "Karriere starten",
    description:
      "Starte deine Ausbildung und baue deine Karriere und Zukunft in Deutschland auf.",
    accent: "red",
  },
];

const SECTORS: {
  icon: string;
  name: string;
  description: string;
  accent: "red" | "green";
}[] = [
  {
    icon: "🏥",
    name: "Pflege",
    description: "Größter Fachkräftemangel in Deutschland",
    accent: "red",
  },
  {
    icon: "⚙️",
    name: "Technik",
    description: "Mechatronik, Elektronik, Automatisierung",
    accent: "green",
  },
  {
    icon: "💻",
    name: "IT",
    description: "Fachinformatik, Systemintegration",
    accent: "red",
  },
  {
    icon: "🔨",
    name: "Handwerk",
    description: "Dachdecker, Tischler, SHK, Maler",
    accent: "green",
  },
  {
    icon: "📦",
    name: "Logistik",
    description: "Lager, Transport, Spedition",
    accent: "red",
  },
  {
    icon: "🏨",
    name: "Hotellerie",
    description: "Service, Rezeption, Küche",
    accent: "green",
  },
];

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Home() {
  return (
    <>
      {/* ───────────────────────── HERO ───────────────────────── */}
      <section className="relative overflow-hidden bg-brand-cream">
        <ZelligePattern id="hero-zellige" opacity={0.04} />
        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col-reverse items-center gap-16 px-4 py-20 lg:flex-row lg:gap-12 lg:px-10 lg:py-0">
          {/* Left column */}
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left"
          >
            <motion.p
              variants={heroItem}
              className="text-[11px] font-bold tracking-[0.2em] text-brand-green"
            >
              🇲🇦 → 🇩🇪&nbsp;&nbsp;MAROKKO TRIFFT DEUTSCHLAND
            </motion.p>
            <motion.h1
              variants={heroItem}
              className="mt-5 font-display text-[42px] font-black leading-[1.05] text-brand-black lg:text-[72px]"
            >
              Deine Ausbildung
              <br />
              in Deutschland.
            </motion.h1>
            <motion.p
              variants={heroItem}
              dir="rtl"
              className="mt-4 font-display text-xl italic text-brand-red"
            >
              ابحث عن تدريبك المهني في ألمانيا
            </motion.p>
            <motion.p
              variants={heroItem}
              className="mt-6 max-w-lg text-lg text-brand-black/70"
            >
              Kuratierte Ausbildungsstellen für marokkanische Bewerber — visa-freundlich,
              wenige Konkurrenten, direkt beim Unternehmen bewerben.
            </motion.p>
            <motion.div
              variants={heroItem}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/jobs"
                  className="inline-flex items-center justify-center rounded-full bg-brand-red px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-red/20 transition-shadow duration-300 hover:shadow-xl hover:shadow-brand-red/40"
                >
                  Jobs durchsuchen →
                </Link>
              </motion.div>
              <motion.div
                initial={{ backgroundColor: "rgba(193,39,45,0)" }}
                whileHover={{ backgroundColor: "rgba(193,39,45,0.08)" }}
                transition={{ duration: 0.25 }}
                className="rounded-full border border-brand-black/15"
              >
                <Link
                  href="/#how"
                  className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-base font-semibold text-brand-black"
                >
                  Wie es funktioniert ↓
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right column */}
          <div className="flex flex-1 items-center justify-center py-8 lg:py-0">
            <div className="relative h-[220px] w-[220px] lg:h-[300px] lg:w-[300px]">
              <div
                className="absolute -inset-10 rounded-full bg-gradient-to-br from-brand-red/20 via-transparent to-brand-green/20 blur-3xl"
                aria-hidden="true"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="relative h-full w-full"
              >
                <Logo size={300} className="h-full w-full" />
              </motion.div>

              <FloatBadge className="-left-5 -top-5 bg-brand-green text-white">
                ✦ Visa-Bereit
              </FloatBadge>
              <FloatBadge
                className="-right-[10px] -top-[10px] bg-brand-gold text-brand-black"
                delay={1}
              >
                ★ 0 Bewerber
              </FloatBadge>
              <FloatBadge
                className="-bottom-[30px] left-1/2 -translate-x-1/2 bg-brand-dark text-white"
                delay={0.5}
              >
                🇩🇪 Ganz Deutschland
              </FloatBadge>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── STATS BAR ───────────────────────── */}
      <section className="bg-brand-dark py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-12 px-4 lg:grid-cols-4 lg:gap-y-0 lg:px-10">
          {STATS.map((stat, i) => (
            <FadeUp
              key={stat.label}
              delay={i * 0.1}
              className={`flex flex-col items-center text-center ${
                i !== 0 ? "lg:border-l lg:border-white/10" : ""
              }`}
            >
              <span
                className={`font-display text-5xl font-black lg:text-7xl ${
                  i % 2 === 0 ? "text-brand-red" : "text-brand-green"
                }`}
              >
                <AnimatedCounter value={stat.value} />
              </span>
              <span className="mt-3 text-xs font-semibold tracking-[0.2em] text-white/50">
                {stat.label}
              </span>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ───────────────────────── HOW IT WORKS ───────────────────────── */}
      <section id="how" className="bg-white py-24 lg:py-[120px]">
        <div className="mx-auto max-w-7xl px-4 lg:px-10">
          <FadeUp className="text-center">
            <SectionLabel color="green">SO FUNKTIONIERT ES</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-black text-brand-black lg:text-[52px]">
              In 3 Schritten zur Ausbildung
            </h2>
          </FadeUp>

          <div className="relative mt-20 flex flex-col gap-16 lg:flex-row lg:gap-10">
            <div
              className="pointer-events-none absolute inset-x-0 top-[18px] hidden border-t-2 border-dashed border-brand-red/25 lg:block"
              aria-hidden="true"
            />
            {STEPS.map((step, i) => (
              <FadeUp key={step.number} delay={i * 0.15} className="flex-1">
                <StepCard {...step} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── SECTORS GRID ───────────────────────── */}
      <section className="relative overflow-hidden bg-brand-cream py-24">
        <div className="relative mx-auto max-w-7xl px-4 lg:px-10">
          <FadeUp className="text-center">
            <SectionLabel color="red">AUSBILDUNGSBEREICHE</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-black text-brand-black lg:text-[52px]">
              Wo Deutschland dich braucht
            </h2>
          </FadeUp>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((sector, i) => (
              <FadeUp key={sector.name} delay={(i % 3) * 0.1}>
                <SectorCard {...sector} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── CTA BANNER ───────────────────────── */}
      <section className="relative overflow-hidden bg-brand-red py-24 lg:py-[100px]">
        <ZelligePattern id="cta-zellige" colorA="#ffffff" colorB="#ffffff" opacity={0.03} />
        <FadeUp className="relative mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-4xl font-black text-white lg:text-[52px]">
            Bereit für deine
            <br />
            Zukunft in Deutschland?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">
            Hunderte Ausbildungsstellen warten auf dich — visa-freundlich, mit wenigen
            Bewerbern.
          </p>
          <motion.div
            className="mt-10 inline-block"
            initial={{ backgroundColor: "#ffffff" }}
            whileHover={{ backgroundColor: "#F5EFE0", scale: 1.03 }}
            transition={{ duration: 0.25 }}
            style={{ borderRadius: "9999px" }}
          >
            <Link
              href="/jobs"
              className="inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-semibold text-brand-red"
            >
              Alle Jobs ansehen →
            </Link>
          </motion.div>
        </FadeUp>
      </section>

      {/* ───────────────────────── FOOTER ───────────────────────── */}
      <footer className="bg-brand-dark pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-16 lg:px-10">
          <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <Logo size={32} />
              <span className="font-display text-lg font-bold text-white">
                AusbildungOne
              </span>
            </Link>
            <nav className="flex items-center gap-8">
              <Link
                href="/jobs"
                className="text-sm text-white/50 transition-colors hover:text-white"
              >
                Jobs
              </Link>
              <Link
                href="/#how"
                className="text-sm text-white/50 transition-colors hover:text-white"
              >
                Wie es funktioniert
              </Link>
            </nav>
          </div>

          <div className="mt-14 flex items-center justify-center gap-3" aria-hidden="true">
            <div className="h-2 w-[60px] rounded-full bg-brand-red" />
            <span className="text-white/30">×</span>
            <div className="flex h-2 w-[60px] overflow-hidden rounded-full">
              <div className="h-full flex-1 bg-brand-black" />
              <div className="h-full flex-1 bg-[#CC0000]" />
              <div className="h-full flex-1 bg-brand-gold" />
            </div>
          </div>

          <p className="mt-10 text-center text-xs text-white/30">
            © 2026 AusbildungOne — Für Marokkaner in Deutschland
          </p>
        </div>

        <div className="flex h-1 w-full" aria-hidden="true">
          <div className="w-1/2 bg-brand-green" />
          <div className="w-1/2 bg-brand-red" />
        </div>
      </footer>
    </>
  );
}
