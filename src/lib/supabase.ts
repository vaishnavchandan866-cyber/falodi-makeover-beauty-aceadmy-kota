import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase client used by the enquiry API route. Uses the service
 * role key so inserts work even with row-level security enabled. Returns null
 * when env vars are missing, so the app builds/runs without Supabase configured
 * (the API route then falls back gracefully).
 */
let cached: SupabaseClient | null = null;

export function getSupabaseAdmin(): SupabaseClient | null {
  if (cached) return cached;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || url.includes("your-project")) return null;

  cached = createClient(url, key, {
    auth: { persistSession: false },
  });
  return cached;
}

export type Enquiry = {
  name: string;
  phone: string;
  interest: string;
  message: string;
  source?: string;
};
