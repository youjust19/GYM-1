import { requireRole } from "@/lib/auth/session";

export default async function MemberLayout({ children }: { children: React.ReactNode }) {
  // manager/front_desk fall back here until their dedicated portals exist —
  // included so ROLE_HOME's fallback doesn't create a redirect loop.
  await requireRole(["member", "manager", "front_desk", "admin"]);
  return <>{children}</>;
}
