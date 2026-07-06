"use client";

import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

const GOOGLE_AUTH_ENABLED = process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED === "true";

/**
 * "Continue with Google" — uses Supabase's built-in OAuth flow, so no
 * client secret is needed in this app. Enable the Google provider under
 * Supabase Dashboard → Authentication → Providers, then flip
 * NEXT_PUBLIC_GOOGLE_AUTH_ENABLED=true in .env.local.
 */
export default function GoogleButton() {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    if (!GOOGLE_AUTH_ENABLED) return;
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  }

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleClick}
      disabled={!GOOGLE_AUTH_ENABLED || loading}
      title={!GOOGLE_AUTH_ENABLED ? "Coming soon — enable in Supabase Auth settings" : undefined}
      className="w-full !normal-case !tracking-normal !font-medium"
    >
      <FaGoogle className="text-base" />
      Continue with Google
    </Button>
  );
}
