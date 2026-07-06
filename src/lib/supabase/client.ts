"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/lib/supabase/types";

/**
 * Browser-side Supabase client. Use inside Client Components only.
 * Reads the public URL + anon key — safe to expose, RLS enforces access.
 *
 * `rememberMe: false` swaps the session storage to sessionStorage so the
 * user is signed out when the browser/tab closes, instead of persisting
 * across visits in localStorage (the default).
 */
export function createClient(rememberMe = true) {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        storage: rememberMe
          ? undefined
          : typeof window !== "undefined"
          ? window.sessionStorage
          : undefined,
      },
    }
  );
}

