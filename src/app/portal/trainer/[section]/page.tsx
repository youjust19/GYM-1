import { notFound } from "next/navigation";
import ComingSoon from "@/components/portal/ComingSoon";
import { findNavItem } from "@/lib/portal/nav";

export default async function TrainerSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const item = findNavItem("trainer", `/portal/trainer/${section}`);
  if (!item) notFound();

  return <ComingSoon title={item.label} description={item.description} />;
}
