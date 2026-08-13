import Link from "next/link";
import sanitizeHtml from "sanitize-html";
import { supabase, type Job } from "@/lib/supabase";
import { ApplyButton } from "@/components/ApplyButton";

const ALLOWED_TAGS = [
  "p",
  "ul",
  "ol",
  "li",
  "strong",
  "em",
  "b",
  "i",
  "a",
  "h2",
  "h3",
  "h4",
  "br",
  "blockquote",
  "span",
];

function sanitizeDescription(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: { a: ["href"] },
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { target: "_blank", rel: "noopener noreferrer" }),
    },
  });
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

async function getJob(id: string): Promise<Job | null> {
  const { data, error } = await supabase.from("jobs").select("*").eq("id", id).single();
  if (error || !data) return null;
  return data;
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await getJob(id);

  if (!job) {
    return (
      <div className="mx-auto flex max-w-[800px] flex-col items-center px-4 py-32 text-center">
        <p className="font-display text-2xl font-bold text-brand-black/60">
          Stelle nicht gefunden
        </p>
        <Link
          href="/jobs"
          className="mt-6 rounded-full bg-brand-red px-6 py-3 text-sm font-semibold text-white"
        >
          ← Alle Jobs
        </Link>
      </div>
    );
  }

  const initial = job.company.charAt(0).toUpperCase();
  const descriptionHtml = job.description ? sanitizeDescription(job.description) : null;

  return (
    <div className="mx-auto max-w-[800px] px-4 py-12 pb-28 sm:pb-12">
      <Link
        href="/jobs"
        className="text-sm text-brand-black/50 transition-colors hover:text-brand-red"
      >
        ← Alle Jobs
      </Link>

      <div className="mt-6 rounded-2xl border border-black/[0.06] bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.04)] sm:p-10">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border-[1.5px] border-black/10 bg-brand-red/[0.04]">
          <span className="font-display text-4xl text-brand-black/40">{initial}</span>
        </div>

        <h1 className="mt-6 font-display text-[28px] font-bold leading-tight text-brand-black sm:text-[42px]">
          {job.title}
        </h1>

        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-brand-black/60">
          <span className="font-semibold text-brand-black">{job.company}</span>
          {job.location && (
            <>
              <span aria-hidden="true">·</span>
              <span>{job.location}</span>
            </>
          )}
          {job.posted_at && (
            <>
              <span aria-hidden="true">·</span>
              <span>{formatDate(job.posted_at)}</span>
            </>
          )}
        </p>

        <div className="my-6 flex items-center gap-2 text-brand-black/15" aria-hidden="true">
          <span className="h-px flex-1 bg-current" />
          <span className="text-brand-red/40">✦</span>
          <span className="h-px flex-1 bg-current" />
        </div>

        {job.tags && job.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {job.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-black/[0.05] px-3 py-1 text-xs font-medium text-brand-black/60"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-8">
          <ApplyButton href={job.url} large />
        </div>
      </div>

      {descriptionHtml && (
        <div className="mt-8 rounded-2xl border border-black/[0.06] bg-white p-6 sm:p-10">
          <div
            className="prose prose-neutral max-w-none leading-[1.8] prose-headings:font-display prose-headings:font-bold prose-headings:text-brand-black prose-p:text-brand-black/70 prose-a:text-brand-red prose-strong:text-brand-black prose-li:text-brand-black/70"
            dangerouslySetInnerHTML={{ __html: descriptionHtml }}
          />
        </div>
      )}

      {/* Sticky apply bar, mobile only */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/[0.08] bg-white p-4 sm:hidden">
        <ApplyButton href={job.url} large />
      </div>
    </div>
  );
}
