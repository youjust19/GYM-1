import { redirect } from "next/navigation";
import { getSessionProfile } from "@/lib/auth/session";
import PortalShell from "@/components/portal/PortalShell";

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const session = await getSessionProfile();

  if (!session) {
    redirect("/login");
  }

  return (
    <PortalShell
      role={session.profile.primary_role}
      fullName={session.profile.full_name}
      email={session.user.email ?? ""}
    >
      {children}
    </PortalShell>
  );
}
