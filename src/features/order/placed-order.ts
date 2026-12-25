"use client";

import { useMemo, useSyncExternalStore } from "react";
import { z } from "zod";

import type { OrderCreated } from "@/lib/api-types";

const STORAGE_KEY = "bon-vach:don-vua-dat";

const placedOrder = z.object({
  code: z.string(),
  accessToken: z.string().nullable(),
  payment: z.object({
    type: z.enum(["REDIRECT", "BANK_TRANSFER", "NONE"]),
    url: z.string().nullable(),
    qrContent: z.string().nullable(),
    bankAccount: z.object({ bankName: z.string(), accountNumber: z.string(), accountName: z.string(), amount: z.number(), transferContent: z.string() }).nullable(),
    expiresAt: z.string().nullable(),
  }),
  /** Vừa bấm Đặt hàng, trang kết quả phải tự mở cổng thanh toán đúng một lần. */
  shouldOpenGateway: z.boolean(),
});

export type PlacedOrder = z.infer<typeof placedOrder>;

const listeners = new Set<() => void>();

/**
 * Nhớ đơn vừa đặt trong thẻ này. Cổng thanh toán trả khách về mà không kèm mã đơn, và khách vãng lai cần `accessToken` để xem đơn.
 * Dùng sessionStorage để đóng thẻ là mất: ai có token đều đọc được địa chỉ của khách.
 */
export function savePlacedOrder(order: PlacedOrder) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  listeners.forEach((notify) => notify());
}

export const toPlacedOrder = ({ code, accessToken, payment }: OrderCreated): PlacedOrder => ({ code, accessToken, payment, shouldOpenGateway: payment.type === "REDIRECT" });

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => void listeners.delete(notify);
}

/** @returns `undefined` khi server đang dựng trang, chưa biết; `null` khi thẻ này chưa đặt đơn nào */
export function usePlacedOrder(): PlacedOrder | null | undefined {
  const raw = useSyncExternalStore<string | null | undefined>(
    subscribe,
    () => sessionStorage.getItem(STORAGE_KEY),
    () => undefined,
  );
  return useMemo(() => (raw ? (parse(raw) ?? null) : raw === undefined ? undefined : null), [raw]);
}

function parse(raw: string) {
  try {
    return placedOrder.safeParse(JSON.parse(raw)).data;
  } catch {
    return undefined;
  }
}
