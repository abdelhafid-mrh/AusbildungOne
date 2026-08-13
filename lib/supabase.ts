import { createClient } from "@supabase/supabase-js";

/** Row shape of the "jobs" table (see supabase/schema.sql). */
export interface Job {
  id: string;
  external_id: string | null;
  title: string;
  company: string;
  location: string | null;
  description: string | null;
  url: string;
  tags: string[] | null;
  posted_at: string | null;
  created_at: string;
}

interface Database {
  public: {
    Tables: {
      jobs: {
        Row: Job;
        Insert: Partial<Job>;
        Update: Partial<Job>;
      };
    };
  };
}

export const supabase = createClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
