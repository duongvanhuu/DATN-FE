import { Banknote, CreditCard, QrCode, Store, Wallet } from "lucide-react";
import type { ReactNode } from "react";

import { Section } from "@/features/account/components/section";
import type { PaymentOption } from "@/lib/api-types";

import type { PaymentMethod } from "../checkout";
import { ChoiceCard } from "./choice-card";

export const METHODS: Record<PaymentMethod, { title: string; note: string; icon: typeof Banknote }> = {
  COD: { title: "Trả tiền khi nhận hàng", note: "Kiểm hàng rồi trả cho người giao", icon: Banknote },
  CASH: { title: "Trả tại cửa hàng", note: "Trả tiền mặt khi tới lấy", icon: Store },
  BANK_TRANSFER: { title: "Chuyển khoản qua mã QR", note: "Quét bằng app ngân hàng", icon: QrCode },
  VNPAY: { title: "VNPAY", note: "Thẻ ATM, Visa, QR ngân hàng", icon: CreditCard },
  MOMO: { title: "Ví MoMo", note: "Mở app MoMo để trả", icon: Wallet },
};

type Props = { options: PaymentOption[]; value: PaymentMethod | undefined; onChange: (method: PaymentMethod) => void; children?: ReactNode };

/** `children` là các việc cùng nhóm tiền nong, đặt ở cuối mục: xuất hoá đơn. */
export function PaymentSection({ options, value, onChange, children }: Props) {
  return (
    <Section title="Thanh toán">
      <div role="radiogroup" aria-label="Cách thanh toán" className="grid gap-2 sm:grid-cols-2">
        {options.map(({ method, available, reason }) => {
          const { title, note, icon: Icon } = METHODS[method];
          return (
            <ChoiceCard
              key={method}
              name="paymentMethod"
              title={title}
              note={available ? note : reason}
              icon={<Icon size={21} strokeWidth={1.7} aria-hidden="true" />}
              checked={value === method}
              disabled={!available}
              onChange={() => onChange(method)}
            />
          );
        })}
      </div>
      {children}
    </Section>
  );
}
