import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ImportScreen } from "@/features/catalog/admin/components/import-screen";

import { AdminHeading } from "../../_components/admin-heading";

export const metadata: Metadata = { title: "Một lần nhập Excel" };
export const instant = false;

export default async function ImportPage({ params }: PageProps<"/admin/nhap-excel/[id]">) {
  const { id } = await params;
  return (
    <>
      <AdminHeading title="Nhập sản phẩm từ Excel">
        <Link href="/admin/nhap-excel" className={buttonVariants({ variant: "link", size: "inline" })}>
          Về các lần đã nhập
        </Link>
      </AdminHeading>
      <ImportScreen importId={Number(id)} />
    </>
  );
}
