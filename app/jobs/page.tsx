"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase, type Job } from "@/lib/supabase";
import { JobCard } from "@/components/JobCard";
import { SkeletonCard } from "@/components/SkeletonCard";

const FILTERS = ["Alle", "Pflege", "Technik", "IT", "Handwerk", "Logistik"] as const;
type SectorFilter = (typeof FILTERS)[number];

const SECTOR_KEYWORDS: Record<Exclude<SectorFilter, "Alle">, string[]> = {
  Pflege: ["pflege", "gesundheit", "pfleger", "krankenpfleg", "altenpfleg", "medizin"],
  Technik: ["technik", "mechatronik", "elektro", "automat", "ingenieur", "engineering"],
  IT: ["informatik", "software", "system", "digital", "developer", "programmier", "it-"],
  Handwerk: [
    "handwerk",
    "dachdecker",
    "tischler",
    "schreiner",
    "maler",
    "shk",
    "sanitär",
    "heizung",
    "bau",
  ],
  Logistik: ["logistik", "lager", "transport", "spedition", "supply chain", "operations"],
};

function matchesSector(job: Job, sector: SectorFilter): boolean {
  if (sector === "Alle") return true;
  const haystack = `${job.title} ${(job.tags ?? []).join(" ")}`.toLowerCase();
  return SECTOR_KEYWORDS[sector].some((keyword) => haystack.includes(keyword));
}

function matchesSearch(job: Job, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return job.title.toLowerCase().includes(q) || job.company.toLowerCase().includes(q);
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<SectorFilter>("Alle");

  useEffect(() => {
    let cancelled = false;

    async function loadJobs() {
      setLoading(true);
      const { data, error: fetchError } = await supabase
        .from("jobs")
        .select("*")
        .order("posted_at", { ascending: false });

      if (cancelled) return;

      if (fetchError) {
        setError(fetchError.message);
      } else {
        setJobs(data ?? []);
      }
      setLoading(false);
    }

    loadJobs();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredJobs = useMemo(
    () => jobs.filter((job) => matchesSector(job, filter) && matchesSearch(job, search)),
    [jobs, filter, search]
  );

  return (
    <>
      <div className="sticky top-[60px] z-40 border-b border-black/[0.08] bg-white/90 backdrop-blur-xl lg:top-[68px]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <p className="whitespace-nowrap text-sm font-semibold text-brand-black/70">
            {loading ? "…" : filteredJobs.length} Ausbildungsstellen
          </p>

          <div className="relative w-full lg:max-w-md">
            <span
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-black/30"
              aria-hidden="true"
            >
              ⌕
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Stelle oder Unternehmen…"
              className="w-full rounded-full border border-black/10 bg-brand-cream/50 py-2.5 pl-10 pr-4 text-sm text-brand-black placeholder:text-brand-black/40 focus:border-brand-red/40 focus:outline-none"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 lg:overflow-visible lg:pb-0">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                  filter === f
                    ? "bg-brand-red text-white"
                    : "bg-brand-black/5 text-brand-black/60 hover:bg-brand-black/10"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-10">
        {loading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="py-24 text-center text-brand-black/50">
            Stellen konnten nicht geladen werden. Bitte versuche es später erneut.
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="flex flex-col items-center py-24 text-center">
            <span className="text-6xl text-brand-red/20" aria-hidden="true">
              ✦
            </span>
            <p className="mt-6 font-display text-2xl font-bold text-brand-black/60">
              Keine Stellen gefunden
            </p>
            <p className="mt-2 text-sm text-brand-black/40">
              Filter anpassen oder später zurückkommen
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
