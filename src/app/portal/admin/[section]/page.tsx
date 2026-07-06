import { notFound } from "next/navigation";
import ComingSoon from "@/components/portal/ComingSoon";
import { findNavItem } from "@/lib/portal/nav";

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const item = findNavItem("admin", `/portal/admin/${section}`);
  if (!item) notFound();

  return <ComingSoon title={item.label} description={item.description} />;
}
