import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { TicketScreen } from "@/features/content/admin/components/ticket-screen";

import { AdminHeading } from "../../_components/admin-heading";

export const metadata: Metadata = { title: "Hỗ trợ khách" };
export const instant = false;

export default async function TicketPage({ params }: PageProps<"/admin/ho-tro/[code]">) {
  const { code } = await params;
  return (
    <>
      <AdminHeading title="Hỗ trợ khách">
        <Link href="/admin/ho-tro" className={buttonVariants({ variant: "link", size: "inline" })}>
          Về danh sách
        </Link>
      </AdminHeading>
      <TicketScreen key={code} code={code} />
    </>
  );
}
