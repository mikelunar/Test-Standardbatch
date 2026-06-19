import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Returns a Supabase client when the public env vars are configured, otherwise
 * null. The site is designed to render with static fallback data when Supabase
 * is not set up, so callers must handle the null case.
 */
export function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) return null;

  return createClient(url, anonKey, {
    auth: { persistSession: false },
  });
}
