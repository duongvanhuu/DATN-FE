import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ReturnScreen } from "@/features/order/admin/components/return-screen";

import { AdminHeading } from "../../_components/admin-heading";

export const metadata: Metadata = { title: "Trả hàng" };
export const instant = false;

export default async function ReturnPage({ params }: PageProps<"/admin/tra-hang/[code]">) {
  const { code } = await params;
  return (
    <>
      <AdminHeading title="Trả hàng">
        <Link href="/admin/tra-hang" className={buttonVariants({ variant: "link", size: "inline" })}>
          Về danh sách
        </Link>
      </AdminHeading>
      <ReturnScreen key={code} code={code} />
    </>
  );
}
