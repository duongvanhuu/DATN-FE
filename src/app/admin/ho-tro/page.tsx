import type { Metadata } from "next";

import { AdminTicketList } from "@/features/content/admin/components/admin-ticket-list";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Hỗ trợ khách" };
export const instant = false;

export default function TicketsPage() {
  return (
    <>
      <AdminHeading title="Hỗ trợ khách" />
      <AdminTicketList />
    </>
  );
}
