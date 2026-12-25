"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { FormButtons } from "@/components/ui/form-buttons";
import { FormError, TextAreaField, TextField } from "@/components/ui/text-field";
import { LocationFields } from "@/features/account/components/location-fields";
import { Section } from "@/features/account/components/section";
import { addressSchema } from "@/features/account/schemas";
import { ApiError } from "@/lib/api-client";
import type { AdminOrder, ShippingAddress } from "@/lib/api-types";
import { useApiSubmit } from "@/lib/use-api-submit";

import { editOrder, useOrderAction, useRefreshAdmin } from "../hooks";

const BEFORE_SHIPPING: AdminOrder["status"][] = ["PENDING_PAYMENT", "PENDING", "CONFIRMED", "PACKED"];

export function OrderReceiver({ order, canProcess }: { order: AdminOrder; canProcess: boolean }) {
  const [isEditing, setEditing] = useState(false);
  const canEdit = canProcess && order.fulfillmentType === "DELIVERY" && BEFORE_SHIPPING.includes(order.status);
  return (
    <Section
      title="Khách hàng"
      action={
        canEdit && !isEditing ? (
          <Button variant="link" size="inline" onClick={() => setEditing(true)}>
            Đổi địa chỉ
          </Button>
        ) : undefined
      }
    >
      <p>
        <b className="font-medium">{order.customerName}</b>
        <a href={`tel:${order.customerPhone}`} className="block text-link hover:underline">
          {order.customerPhone}
        </a>
        {order.customerEmail && (
          <a href={`mailto:${order.customerEmail}`} className="block break-words text-link hover:underline">
            {order.customerEmail}
          </a>
        )}
        {order.shipAddressText && <span className="mt-2 block">{order.shipAddressText}</span>}
      </p>
      {order.customerNote && (
        <p className="mt-3 border-l-3 border-highlight-dark pl-3">
          <span className="block text-[13px] text-muted-foreground">Khách nhắn</span>
          <span className="whitespace-pre-line">{order.customerNote}</span>
        </p>
      )}
      {isEditing && <AddressForm order={order} onClose={() => setEditing(false)} />}
    </Section>
  );
}

const schema = addressSchema.omit({ isDefault: true });

/** Đơn chỉ lưu địa chỉ đã ghép thành một dòng, nên phải chọn lại từ đầu. */
function AddressForm({ order, onClose }: { order: AdminOrder; onClose: () => void }) {
  const refresh = useRefreshAdmin();
  const { register, handleSubmit, setError, setValue, control, formState } = useForm<ShippingAddress>({
    resolver: zodResolver(schema),
    defaultValues: { recipientName: order.customerName, phone: order.customerPhone, provinceId: 0, wardId: 0, street: "" },
  });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const [provinceId, wardId] = useWatch({ control, name: ["provinceId", "wardId"] });
  const onSubmit = handleSubmit((shippingAddress) =>
    submit(
      async () => {
        await editOrder(order.code, { shippingAddress, version: order.version }).catch((error: unknown) => {
          throw withoutPrefix(error);
        });
        toast.success("Đã đổi địa chỉ giao");
        onClose();
        await refresh();
      },
      (error) => void (error.code === "VERSION_CONFLICT" && refresh()),
    ),
  );
  return (
    <form onSubmit={onSubmit} noValidate aria-label="Đổi địa chỉ giao" className="mt-4 grid gap-4 border-t pt-4">
      <p className="text-[13px] text-muted-foreground">Phí giao hàng giữ nguyên vì khách đã đồng ý số tiền đó.</p>
      <FormError>{formError}</FormError>
      <TextField label="Người nhận" required error={errors.recipientName?.message} {...register("recipientName")} />
      <TextField label="Số điện thoại" type="tel" required error={errors.phone?.message} {...register("phone")} />
      <LocationFields
        provinceId={provinceId}
        wardId={wardId}
        province={register("provinceId", { setValueAs: Number, onChange: () => setValue("wardId", 0) })}
        ward={register("wardId", { setValueAs: Number })}
        errors={errors}
      />
      <TextField label="Số nhà, tên đường" required error={errors.street?.message} {...register("street")} />
      <FormButtons label="Lưu địa chỉ" isSubmitting={isSubmitting} onCancel={onClose} />
    </form>
  );
}

/** Backend gọi tên ô là `shippingAddress.street`, form này chỉ có địa chỉ nên bỏ phần đầu. */
const withoutPrefix = (error: unknown) =>
  error instanceof ApiError
    ? new ApiError(error.status, error.code, error.message, error.fields?.map(({ field, message }) => ({ field: field.replace(/^shippingAddress\./, ""), message })), error.details, error.traceId)
    : error;

/** Đặt `key` theo ghi chú đã lưu: người khác vừa sửa ghi chú thì ô này nạp lại, còn bấm nút khác trên trang thì chữ đang gõ vẫn còn. */
export function OrderNote({ order, canProcess }: { order: AdminOrder; canProcess: boolean }) {
  const action = useOrderAction();
  const saved = order.internalNote ?? "";
  const [note, setNote] = useState(saved);
  if (!canProcess) return saved ? <Section title="Ghi chú nội bộ"><p className="whitespace-pre-line">{saved}</p></Section> : null;
  return (
    <Section title="Ghi chú nội bộ">
      <TextAreaField label="Khách không thấy phần này" rows={2} maxLength={1000} value={note} onChange={(event) => setNote(event.target.value)} />
      {note.trim() !== saved && (
        <Button size="sm" className="mt-2" disabled={action.isPending} onClick={() => action.mutate({ run: () => editOrder(order.code, { internalNote: note.trim(), version: order.version }), done: "Đã lưu ghi chú" })}>
          Lưu ghi chú
        </Button>
      )}
    </Section>
  );
}
