import { createClient } from '@supabase/supabase-js';

/**
 * Stateless public Supabase client for Server Components, ISR, sitemaps, and
 * generateStaticParams — never reads cookies, so pages remain fast and cacheable.
 */
export function createPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    return null;
  }
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
