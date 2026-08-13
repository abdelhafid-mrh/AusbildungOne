# AusbildungOne

A job board for Ausbildung (apprenticeship) positions in Germany, sourced from
the free [Arbeitnow](https://www.arbeitnow.com/api/job-board-api) job board
API.

## Status

- ✅ Step 1: Python data pipeline (`pipeline/fetch_jobs.py`)
- ✅ Step 2: Supabase database schema (`supabase/schema.sql`)
- ⏳ Step 3: Website — not built yet, pending confirmation

## Step 1 — Data pipeline

`pipeline/fetch_jobs.py` fetches listings from the Arbeitnow job board API,
keeps only:

- Ausbildung / apprenticeship postings (matched on `job_types`, `tags`, and
  `title`)
- located in Germany (matched on the `location` field against German states
  and major cities)
- posted within the last 14 days (configurable via `--days`)

...and upserts them into the Supabase `jobs` table, keyed on `external_id`
(the Arbeitnow job slug) so re-running the script is idempotent.

### Setup

```bash
cd pipeline
python -m venv .venv
.venv\Scripts\activate        # Windows
pip install -r requirements.txt
```

Copy `.env.example` (in the repo root) to `.env` and fill in your Supabase
credentials, or set the environment variables directly:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Only `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are used by
the pipeline (the service role key is required to write, since the table's
Row Level Security policy only allows public reads). The anon key will be
used later by the website.

### Run

```bash
python fetch_jobs.py                # fetch + upsert last 14 days
python fetch_jobs.py --days 30      # widen the window
python fetch_jobs.py --dry-run -v   # fetch + filter only, print results, no writes
```

## Step 2 — Database

Run `supabase/schema.sql` in the Supabase SQL editor. It creates the `jobs`
table with public read access via Row Level Security, plus an index on
`posted_at` for the feed's default sort order.

## Next step (not built yet)

The website (Next.js frontend reading from Supabase) is planned as Step 3 —
waiting for confirmation before starting.
