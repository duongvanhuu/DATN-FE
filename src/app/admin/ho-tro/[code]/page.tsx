import type { Metadata } from "next";

import { TicketScreen } from "@/features/content/admin/components/ticket-screen";

import { AdminHeading } from "../../_components/admin-heading";
import { BackToList } from "../../_components/back-to-list";

export const metadata: Metadata = { title: "Hỗ trợ khách" };
export const instant = false;

export default async function TicketPage({ params }: PageProps<"/admin/ho-tro/[code]">) {
  const { code } = await params;
  return (
    <>
      <AdminHeading title="Hỗ trợ khách">
        <BackToList href="/admin/ho-tro" />
      </AdminHeading>
      <TicketScreen key={code} code={code} />
    </>
  );
}
