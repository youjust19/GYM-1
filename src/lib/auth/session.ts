import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { AppRole } from "@/lib/supabase/types";

/**
 * Fetches the current authenticated user plus their `identity.profiles`
 * row (which carries the RBAC `primary_role`). Returns null if signed out.
 *
 * Throws (instead of returning null) on a genuine backend error — e.g. the
 * `identity` schema not being exposed yet, or the migration not applied.
 * This is deliberate: silently treating a misconfigured backend as
 * "signed out" causes an infinite redirect loop (login succeeds → sent to
 * /portal → profile fetch fails → treated as signed out → sent to /login →
 * middleware sees a valid session → sent back to /portal → ...). Throwing
 * surfaces a real error page instead so the actual problem is visible.
 */
export async function getSessionProfile() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile, error } = await supabase
    .schema("identity")
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) {
    // PGRST116 = no matching row (0 rows) — treat as "not provisioned yet".
    if (error.code === "PGRST116") return null;

    // Anything else (PGRST106 "Invalid schema", network errors, etc.) is a
    // real misconfiguration — surface it instead of looping.
    throw new Error(
      `Failed to load identity.profiles for user ${user.id}: ${error.message} ` +
        `(code: ${error.code}). Check that the identity/organization/membership ` +
        `schemas are exposed in Supabase Dashboard → Settings → API → Exposed schemas, ` +
        `and that supabase/migrations/0002_identity_organization_membership.sql has been applied.`
    );
  }

  if (!profile) return null;

  return { user, profile };
}

/**
 * Path each role lands on immediately after login. `manager` and
 * `front_desk` don't have dedicated portals yet, so they fall back to the
 * member portal until those phases are built.
 */
export const ROLE_HOME: Record<AppRole, string> = {
  admin: "/portal/admin",
  manager: "/portal/member",
  trainer: "/portal/trainer",
  front_desk: "/portal/member",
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

  if (!allowed.includes(session.profile.primary_role)) {
    redirect(ROLE_HOME[session.profile.primary_role]);
  }

  return session;
}
