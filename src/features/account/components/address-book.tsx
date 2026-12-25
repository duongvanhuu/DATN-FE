"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { FormError } from "@/components/ui/text-field";
import type { Address } from "@/lib/api-types";

import { useAddresses, useDeleteAddress, useRequiredMe } from "../hooks";
import { AddressForm } from "./address-form";
import { Section, SectionSkeleton } from "./section";

export function AddressBook() {
  const { me, error } = useRequiredMe();
  const { data: addresses, error: addressError } = useAddresses(me !== undefined);
  const deleteAddress = useDeleteAddress();
  // "new" là đang thêm, số là mã địa chỉ đang sửa
  const [editing, setEditing] = useState<number | "new" | null>(null);

  if (error ?? addressError) return <FormError>{(error ?? addressError)?.message}</FormError>;
  if (!me || !addresses) return <SectionSkeleton />;

  const close = () => setEditing(null);
  const saved = () => {
    toast.success("Đã lưu địa chỉ");
    close();
  };
  const isFirst = addresses.length === 0;

  return (
    <div className="flex flex-col gap-3">
      {editing === "new" || isFirst ? (
        <Section title="Thêm địa chỉ" description={isFirst ? "Bạn chưa lưu địa chỉ nào. Lưu sẵn thì lúc đặt hàng khỏi nhập lại." : undefined}>
          <AddressForm defaults={isFirst ? { recipientName: me.fullName, phone: me.phone ?? "" } : undefined} onDone={saved} onCancel={isFirst ? undefined : close} />
        </Section>
      ) : (
        <Button className="self-start" onClick={() => setEditing("new")}>
          Thêm địa chỉ
        </Button>
      )}
      {addresses.map((address) =>
        editing === address.id ? (
          <Section key={address.id} title="Sửa địa chỉ">
            <AddressForm address={address} onDone={saved} onCancel={close} />
          </Section>
        ) : (
          <AddressCard key={address.id} address={address} onEdit={() => setEditing(address.id)} onDelete={() => deleteAddress.mutate(address.id)} />
        ),
      )}
    </div>
  );
}

function AddressCard({ address, onEdit, onDelete }: { address: Address; onEdit: () => void; onDelete: () => void }) {
  return (
    <article className="flex flex-wrap items-start justify-between gap-3 rounded-lg bg-card p-4 md:p-5">
      <div className="min-w-0 flex-1 basis-64">
        <p>
          <b>{address.recipientName}</b> <span className="ml-1.5 text-muted-foreground tabular-nums">{address.phone}</span>
          {address.isDefault && <span className="ml-2 rounded-sm bg-primary-soft px-1.5 py-0.5 text-xs font-medium text-primary">Mặc định</span>}
        </p>
        <p className="mt-1">
          {address.street}, {address.wardName}, {address.provinceName}
        </p>
      </div>
      <div className="flex gap-2">
        <Button variant="plain" size="sm" onClick={onEdit}>
          Sửa
        </Button>
        <ConfirmButton variant="plain" size="sm" title="Xoá địa chỉ này?" description={`${address.street}, ${address.wardName}`} confirmLabel="Xoá" onConfirm={onDelete}>
          Xoá
        </ConfirmButton>
      </div>
    </article>
  );
}
