import { requireRole } from "@/lib/auth/session";

export default async function TrainerLayout({ children }: { children: React.ReactNode }) {
  await requireRole(["trainer", "admin"]);
  return <>{children}</>;
}
