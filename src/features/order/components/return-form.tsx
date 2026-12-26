"use client";

import Image from "next/image";
import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { PhotoPicker } from "@/components/ui/photo-picker";
import { QuantityField } from "@/components/ui/quantity-field";
import { SelectField, TextAreaField } from "@/components/ui/text-field";
import type { Order } from "@/lib/api-types";
import { focusOnMount } from "@/lib/focus-on-mount";
import { formatMoney, formatNumber } from "@/lib/format";

import { type OrderKey, useCreateReturn } from "../hooks";
import { estimateRefund, RETURN_REASON, RETURN_REASONS } from "../returns";

const MAX_PHOTOS = 5;

/** Khách chọn món, số lượng và lý do. Hoàn bao nhiêu thì tính ngay để khách biết trước, số thật tính lúc kho nhận hàng. */
export function ReturnForm({ order, orderKey, onClose }: { order: Order; orderKey: OrderKey; onClose: () => void }) {
  const items = order.items.filter((item) => item.returnableQuantity > 0);
  const [quantities, setQuantities] = useState<Record<number, number>>(() => (items.length === 1 && items[0].returnableQuantity === 1 ? { [items[0].id]: 1 } : {}));
  const [reasonText, setReasonText] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [isUploading, setUploading] = useState(false);
  const [errors, setErrors] = useState<{ items?: string; reason?: string; description?: string }>({});
  const create = useCreateReturn(orderKey);

  const reason = RETURN_REASONS.find((value) => value === reasonText) ?? null;
  const chosen = items.flatMap((item) => (quantities[item.id] > 0 ? [{ orderItemId: item.id, quantity: quantities[item.id] }] : []));
  const estimate = estimateRefund(order, quantities, reason);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found = {
      items: chosen.length === 0 ? "Chọn số lượng của ít nhất một món" : undefined,
      reason: reason ? undefined : "Chọn lý do",
      description: reason === "OTHER" && !description.trim() ? "Ghi lý do để cửa hàng biết" : undefined,
    };
    setErrors(found);
    if (!reason || found.items || found.description) return;
    create.mutate({ type: "RETURN", reason, description: description.trim() || undefined, imageUrls, items: chosen }, { onSuccess: onClose });
  };

  return (
    <form ref={focusOnMount} tabIndex={-1} onSubmit={onSubmit} noValidate aria-label="Trả hàng" className="flex flex-col gap-4 rounded-lg border border-primary p-4">
      <div>
        <h2 className="font-bold">Trả hàng</h2>
        <p className="text-[13px] text-muted-foreground">Cửa hàng xem yêu cầu rồi trả lời bạn. Được đồng ý thì mới gửi hàng về.</p>
      </div>
      <fieldset aria-describedby={errors.items ? "return-items-error" : undefined}>
        <legend className="mb-1 font-medium">Trả món nào, mấy cái</legend>
        <ul className="divide-y border-y">
          {items.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3">
              {item.imageUrl ? (
                <Image src={item.imageUrl} alt="" width={52} height={52} className="size-13 shrink-0 rounded-md border object-cover" />
              ) : (
                <span className="size-13 shrink-0 rounded-md bg-muted" />
              )}
              <span className="min-w-0 flex-[1_1_160px]">
                <span className="line-clamp-2">
                  {item.productName}
                  {item.variantName && `, ${item.variantName}`}
                </span>
                <span className="text-[13px] text-muted-foreground">
                  Trả được {formatNumber(item.returnableQuantity)} {item.unit.toLowerCase()}, giá {formatMoney(item.unitPrice)}
                </span>
              </span>
              <QuantityField
                label={`Số ${item.unit.toLowerCase()} trả lại, ${item.productName}`}
                value={quantities[item.id] ?? 0}
                max={item.returnableQuantity}
                rule={{ minOrderQty: 0, orderMultiple: 1 }}
                live
                onChange={(quantity) => {
                  setQuantities({ ...quantities, [item.id]: quantity });
                  setErrors({ ...errors, items: undefined });
                }}
              />
            </li>
          ))}
        </ul>
        {errors.items && (
          <p id="return-items-error" role="alert" className="mt-1 text-[13px] text-buy">
            {errors.items}
          </p>
        )}
      </fieldset>
      <SelectField
        label="Lý do"
        required
        value={reasonText}
        error={errors.reason}
        onChange={(event) => {
          setReasonText(event.target.value);
          setErrors({ ...errors, reason: undefined, description: undefined });
        }}
      >
        <option value="">Chọn lý do</option>
        {RETURN_REASONS.map((value) => (
          <option key={value} value={value}>
            {RETURN_REASON[value]}
          </option>
        ))}
      </SelectField>
      <TextAreaField
        label="Tình trạng hàng"
        required={reason === "OTHER"}
        maxLength={1000}
        value={description}
        error={errors.description}
        placeholder="Ví dụ: cắm nguồn không lên đèn, chân số 3 bị gãy"
        onChange={(event) => {
          setDescription(event.target.value);
          setErrors({ ...errors, description: undefined });
        }}
      />
      {/* Khách vãng lai không có phiên đăng nhập nên không xin được chữ ký tải ảnh */}
      {orderKey.token === null && <PhotoPicker label="Ảnh chụp hàng" purpose="RETURN_IMAGE" max={MAX_PHOTOS} urls={imageUrls} onChange={setImageUrls} onBusyChange={setUploading} />}
      {estimate.total > 0 && (
        <p aria-live="polite" className="rounded-lg bg-primary-soft px-3 py-2">
          Dự kiến hoàn lại <b className="tabular-nums">{formatMoney(estimate.total)}</b>
          {estimate.delivery > 0 && `, gồm cả ${formatMoney(estimate.delivery)} phí giao hàng`}.
          <span className="block text-[13px] text-muted-foreground">
            {estimate.keepsDelivery && "Phí giao hàng không được hoàn vì hàng không có lỗi. "}
            Số cuối cùng tính theo hàng cửa hàng nhận được.
          </span>
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={create.isPending || isUploading}>
          {create.isPending ? "Đang gửi" : "Gửi yêu cầu"}
        </Button>
        <Button variant="plain" onClick={onClose}>
          Thôi
        </Button>
      </div>
    </form>
  );
}
