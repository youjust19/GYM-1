import { redirect } from "next/navigation";
import { getSessionProfile, ROLE_HOME } from "@/lib/auth/session";

export default async function PortalIndexPage() {
  const session = await getSessionProfile();
  redirect(session ? ROLE_HOME[session.profile.primary_role] : "/login");
}
