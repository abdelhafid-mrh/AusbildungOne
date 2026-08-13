"""
fetch_jobs.py — AusbildungOne data pipeline.

Fetches job listings from the free, unauthenticated Arbeitnow Job Board API
(https://www.arbeitnow.com/api/job-board-api), keeps only Ausbildung
(apprenticeship) postings located in Germany that were posted within the
last N days, and upserts them into the Supabase "jobs" table.

Usage:
    python fetch_jobs.py [--days 14] [--dry-run] [--verbose]

Environment variables (see .env.example):
    NEXT_PUBLIC_SUPABASE_URL   - Supabase project URL
    SUPABASE_SERVICE_ROLE_KEY  - Supabase service role key (needed to write;
                                  bypasses Row Level Security)
"""

from __future__ import annotations

import argparse
import logging
import os
import sys
import time
from datetime import datetime, timedelta, timezone
from typing import Any, Iterable

import requests

try:
    from dotenv import load_dotenv

    load_dotenv()
except ImportError:
    # python-dotenv is optional; env vars can also be set by the shell / CI.
    pass

API_URL = "https://www.arbeitnow.com/api/job-board-api"
REQUEST_TIMEOUT = 20  # seconds
MAX_PAGES = 50  # safety cap so a bug can't loop forever

# Arbeitnow enforces ~50 requests/minute (see the X-RateLimit-* response
# headers) and asks API consumers "please do not abuse" the service. Pace
# requests comfortably under that limit and retry with backoff on 429s.
REQUEST_DELAY = 1.3  # seconds between successful requests
MAX_RETRIES = 5
RETRY_BACKOFF_BASE = 5  # seconds; doubles on each subsequent retry

# `created_at` order within/across pages isn't perfectly monotonic (observed
# multi-hour jitter), so the "stop paginating" cutoff is given a generous
# safety margin beyond the actual --days filter to avoid missing jobs near
# the boundary. Jobs are still filtered strictly against `--days` afterwards.
STOP_MARGIN = timedelta(days=2)

# Keywords that identify an "Ausbildung" (apprenticeship) posting. Arbeitnow
# jobs carry the type in `job_types`, and often repeat it in `tags` and the
# `title`, so we check all three to be safe.
AUSBILDUNG_KEYWORDS = ("ausbildung", "apprenticeship", "duale ausbildung")

# German states + a handful of major cities, used to recognize a German
# location when the API doesn't expose an explicit country field. Matching
# is case-insensitive and substring-based against the `location` string.
GERMAN_LOCATION_HINTS = (
    "germany", "deutschland",
    "baden-württemberg", "baden-wurttemberg", "bayern", "bavaria", "berlin",
    "brandenburg", "bremen", "hamburg", "hessen", "hesse",
    "mecklenburg-vorpommern", "niedersachsen", "lower saxony",
    "nordrhein-westfalen", "north rhine-westphalia", "nrw",
    "rheinland-pfalz", "rhineland-palatinate", "saarland", "sachsen",
    "saxony", "sachsen-anhalt", "saxony-anhalt", "schleswig-holstein",
    "thüringen", "thueringen", "thuringia",
    "münchen", "muenchen", "munich", "köln", "koeln", "cologne",
    "frankfurt", "stuttgart", "düsseldorf", "duesseldorf", "dortmund",
    "essen", "leipzig", "dresden", "hannover", "nürnberg", "nuernberg",
    "duisburg", "bochum", "wuppertal", "bielefeld", "bonn", "mannheim",
    "karlsruhe", "wiesbaden", "münster", "muenster", "augsburg",
    "mönchengladbach", "gelsenkirchen", "aachen", "braunschweig", "kiel",
    "chemnitz", "halle", "magdeburg", "freiburg", "krefeld", "lübeck",
    "oberhausen", "erfurt", "mainz", "rostock", "kassel", "potsdam",
)

logger = logging.getLogger("fetch_jobs")


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--days",
        type=int,
        default=14,
        help="Only keep jobs posted within this many days (default: 14).",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Fetch and filter jobs but do not write to Supabase.",
    )
    parser.add_argument(
        "--verbose", "-v",
        action="store_true",
        help="Enable debug logging.",
    )
    return parser.parse_args(argv)


def get_with_retry(url: str) -> dict[str, Any]:
    """GET a URL with retry + backoff on 429 / transient errors."""
    last_error: Exception | None = None
    for attempt in range(1, MAX_RETRIES + 1):
        try:
            resp = requests.get(url, timeout=REQUEST_TIMEOUT)
        except requests.exceptions.RequestException as exc:
            last_error = exc
            wait = RETRY_BACKOFF_BASE * (2 ** (attempt - 1))
            logger.warning("Request error (%s); retrying in %ds (attempt %d/%d)", exc, wait, attempt, MAX_RETRIES)
            time.sleep(wait)
            continue

        if resp.status_code == 429 or resp.status_code >= 500:
            retry_after = resp.headers.get("Retry-After")
            wait = float(retry_after) if retry_after else RETRY_BACKOFF_BASE * (2 ** (attempt - 1))
            logger.warning(
                "Got HTTP %d from %s; retrying in %.0fs (attempt %d/%d)",
                resp.status_code, url, wait, attempt, MAX_RETRIES,
            )
            time.sleep(wait)
            continue

        resp.raise_for_status()
        return resp.json()

    raise RuntimeError(f"Failed to fetch {url} after {MAX_RETRIES} retries") from last_error


def fetch_all_pages(cutoff: datetime) -> Iterable[dict[str, Any]]:
    """Yield raw job dicts from the Arbeitnow API, stopping once a full page
    is well past `cutoff` (the API is roughly newest-first, but `created_at`
    order within/across pages is not strictly monotonic, so a safety margin
    is applied before stopping)."""
    url: str | None = API_URL
    page = 0
    stop_cutoff = cutoff - STOP_MARGIN

    while url and page < MAX_PAGES:
        page += 1
        if page > 1:
            time.sleep(REQUEST_DELAY)
        logger.debug("Fetching page %d: %s", page, url)
        payload = get_with_retry(url)

        jobs = payload.get("data", [])
        if not jobs:
            break

        yield from jobs

        newest_on_page = max(
            datetime.fromtimestamp(j["created_at"], tz=timezone.utc)
            for j in jobs
            if j.get("created_at") is not None
        )
        if newest_on_page < stop_cutoff:
            logger.debug(
                "Newest job on page %d (%s) is already before the stop cutoff "
                "(%s); stopping.",
                page, newest_on_page, stop_cutoff,
            )
            break

        url = (payload.get("links") or {}).get("next") or None


def is_ausbildung(job: dict[str, Any]) -> bool:
    haystacks = [
        job.get("title") or "",
        " ".join(job.get("job_types") or []),
        " ".join(job.get("tags") or []),
    ]
    text = " ".join(haystacks).lower()
    return any(keyword in text for keyword in AUSBILDUNG_KEYWORDS)


def is_in_germany(job: dict[str, Any]) -> bool:
    location = (job.get("location") or "").lower()
    if not location:
        return False
    return any(hint in location for hint in GERMAN_LOCATION_HINTS)


def is_recent(job: dict[str, Any], cutoff: datetime) -> bool:
    created_at = job.get("created_at")
    if created_at is None:
        return False
    posted_at = datetime.fromtimestamp(created_at, tz=timezone.utc)
    return posted_at >= cutoff


def to_row(job: dict[str, Any]) -> dict[str, Any]:
    """Map a raw Arbeitnow job dict to a "jobs" table row."""
    posted_at = None
    if job.get("created_at") is not None:
        posted_at = datetime.fromtimestamp(
            job["created_at"], tz=timezone.utc
        ).isoformat()

    return {
        "external_id": job.get("slug"),
        "title": job.get("title"),
        "company": job.get("company_name"),
        "location": job.get("location"),
        "description": job.get("description"),
        "url": job.get("url"),
        "tags": sorted(set((job.get("tags") or []) + (job.get("job_types") or []))),
        "posted_at": posted_at,
    }


def filter_jobs(raw_jobs: Iterable[dict[str, Any]], cutoff: datetime) -> list[dict[str, Any]]:
    rows = []
    seen_ids = set()
    for job in raw_jobs:
        if not is_recent(job, cutoff):
            continue
        if not is_ausbildung(job):
            continue
        if not is_in_germany(job):
            continue
        row = to_row(job)
        if not row["external_id"] or not row["url"] or not row["title"] or not row["company"]:
            logger.debug("Skipping job with missing required fields: %s", job.get("slug"))
            continue
        if row["external_id"] in seen_ids:
            continue
        seen_ids.add(row["external_id"])
        rows.append(row)
    return rows


def get_supabase_client():
    from supabase import create_client

    url = os.environ.get("NEXT_PUBLIC_SUPABASE_URL")
    key = os.environ.get("SUPABASE_SERVICE_ROLE_KEY")
    if not url or not key:
        raise SystemExit(
            "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. "
            "Copy .env.example to .env and fill in your Supabase credentials."
        )
    return create_client(url, key)


def upsert_jobs(rows: list[dict[str, Any]]) -> None:
    if not rows:
        logger.info("No jobs to upsert.")
        return

    client = get_supabase_client()
    batch_size = 200
    for i in range(0, len(rows), batch_size):
        batch = rows[i : i + batch_size]
        client.table("jobs").upsert(batch, on_conflict="external_id").execute()
        logger.info("Upserted %d rows (batch %d).", len(batch), i // batch_size + 1)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    logging.basicConfig(
        level=logging.DEBUG if args.verbose else logging.INFO,
        format="%(asctime)s %(levelname)s %(message)s",
    )

    cutoff = datetime.now(timezone.utc) - timedelta(days=args.days)
    logger.info("Fetching jobs posted on/after %s ...", cutoff.date())

    raw_jobs = list(fetch_all_pages(cutoff))
    logger.info("Fetched %d raw jobs from Arbeitnow.", len(raw_jobs))

    rows = filter_jobs(raw_jobs, cutoff)
    logger.info("%d jobs matched Ausbildung + Germany + last %d days.", len(rows), args.days)

    if args.dry_run:
        logger.info("Dry run - not writing to Supabase.")
        for row in rows[:10]:
            logger.info(" - %s @ %s (%s)", row["title"], row["company"], row["location"])
        return 0

    upsert_jobs(rows)
    logger.info("Done.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
