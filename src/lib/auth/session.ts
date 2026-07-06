import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { AppRole } from "@/lib/supabase/types";

/**
 * Fetches the current authenticated user plus their `profiles` row
 * (which carries the RBAC `role`). Returns null if signed out.
 */
export async function getSessionProfile() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) return null;

  return { user, profile };
}

/** Path each role lands on immediately after login. */
export const ROLE_HOME: Record<AppRole, string> = {
  admin: "/portal/admin",
  trainer: "/portal/trainer",
  member: "/portal/member",
};

/**
 * Server-side guard for portal route groups. Redirects to `/login` if
 * signed out, or to the caller's own portal home if their role doesn't
 * match `allowed`.
 */
export async function requireRole(allowed: AppRole[]) {
  const session = await getSessionProfile();

  if (!session) {
    redirect("/login");
  }

  if (!allowed.includes(session.profile.role)) {
    redirect(ROLE_HOME[session.profile.role]);
  }

  return session;
}
