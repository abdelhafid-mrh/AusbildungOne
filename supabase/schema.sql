-- AusbildungOne — "jobs" table
-- Run this in the Supabase SQL editor.

CREATE TABLE jobs (
  id uuid default gen_random_uuid() primary key,
  external_id text unique,
  title text not null,
  company text not null,
  location text,
  description text,
  url text not null,
  tags text[],
  posted_at timestamptz,
  created_at timestamptz default now()
);

ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public read" ON jobs FOR SELECT USING (true);

-- Helpful for sorting the feed by newest posting and for the pipeline's
-- "last 14 days" filter.
CREATE INDEX jobs_posted_at_idx ON jobs (posted_at DESC);
