"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import type { Job } from "@/lib/supabase";
import { ApplyButton } from "@/components/ApplyButton";

interface JobCardProps {
  job: Job;
}

const cardVariants: Variants = {
  rest: {
    y: 0,
    scale: 1,
    boxShadow: "0 0px 0px rgba(193,39,45,0)",
    borderColor: "rgba(0,0,0,0.07)",
  },
  hover: {
    y: -10,
    scale: 1.012,
    boxShadow: "0 28px 64px rgba(193,39,45,0.12)",
    borderColor: "rgba(193,39,45,0.3)",
  },
};

const circleVariants: Variants = {
  rest: { borderColor: "rgba(0,0,0,0.1)" },
  hover: { borderColor: "#C1272D" },
};

const letterVariants: Variants = {
  rest: { color: "rgba(26,26,26,0.35)" },
  hover: { color: "#C1272D" },
};

function daysAgo(dateStr: string | null): string {
  if (!dateStr) return "";
  const days = Math.max(0, Math.floor((Date.now() - new Date(dateStr).getTime()) / 86_400_000));
  if (days === 0) return "heute";
  if (days === 1) return "vor 1 Tag";
  return `vor ${days} Tagen`;
}

/**
 * Small, stable "applicant count" placeholder derived from the job id.
 * The schema has no real applicant tracking — this keeps the number
 * consistent per job instead of random on every render.
 */
function placeholderApplicants(id: string): number {
  let hash = 0;
  for (const char of id) hash = (hash + char.charCodeAt(0)) % 5;
  return hash;
}

export function JobCard({ job }: JobCardProps) {
  const initial = job.company.charAt(0).toUpperCase();
  const applicants = placeholderApplicants(job.id);

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={cardVariants}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="overflow-hidden rounded-[14px] border bg-white"
    >
      <Link href={`/jobs/${job.id}`} className="block p-6">
        <motion.div
          variants={circleVariants}
          transition={{ duration: 0.25 }}
          className="flex h-[52px] w-[52px] items-center justify-center rounded-full border-[1.5px] bg-brand-red/[0.04]"
        >
          <motion.span
            variants={letterVariants}
            transition={{ duration: 0.25 }}
            className="font-display text-[22px]"
          >
            {initial}
          </motion.span>
        </motion.div>

        <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-brand-black/40">
          {job.company}
        </p>
        <h3 className="mt-1.5 line-clamp-2 font-display text-lg font-bold leading-[1.3] text-brand-black">
          {job.title}
        </h3>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-brand-black/50">
          {job.location && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green" aria-hidden="true" />
              {job.location}
            </span>
          )}
          <span>{daysAgo(job.posted_at)}</span>
          <span>{applicants} Bewerber</span>
        </div>

        <div className="my-4 flex items-center gap-2 text-brand-black/15" aria-hidden="true">
          <span className="h-px flex-1 bg-current" />
          <svg width="8" height="8" viewBox="0 0 8 8" className="shrink-0">
            <rect x="1" y="1" width="6" height="6" transform="rotate(45 4 4)" fill="currentColor" />
          </svg>
          <span className="h-px flex-1 bg-current" />
        </div>
      </Link>

      <div className="px-6 pb-6">
        <ApplyButton href={job.url} />
      </div>
    </motion.div>
  );
}
