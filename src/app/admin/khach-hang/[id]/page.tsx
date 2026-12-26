import type { Metadata } from "next";
import { notFound } from "next/navigation";


import { AdminHeading } from "../../_components/admin-heading";
import { Customer } from "./_components/customer";
import { BackToList } from "../../_components/back-to-list";

export const metadata: Metadata = { title: "Khách hàng" };
export const instant = false;

export default async function CustomerPage({ params }: PageProps<"/admin/khach-hang/[id]">) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  return (
    <>
      <AdminHeading title="Khách hàng">
        <BackToList href="/admin/khach-hang" />
      </AdminHeading>
      <Customer key={id} id={id} />
    </>
  );
}
