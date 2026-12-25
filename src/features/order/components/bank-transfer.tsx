"use client";

import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import type { PaymentAction } from "@/lib/api-types";
import { formatDateTime, formatMoney } from "@/lib/format";

/** Mã QR và số tài khoản. Khách ghi sai nội dung thì tiền không tự khớp được với đơn, nên có nút chép. */
export function BankTransfer({ qrContent, bankAccount, expiresAt }: Pick<PaymentAction, "qrContent" | "bankAccount" | "expiresAt">) {
  if (!bankAccount) return null;
  return (
    <div className="mt-4 flex flex-wrap items-start gap-x-6 gap-y-4">
      {qrContent && (
        <div className="rounded-lg border p-3 max-sm:mx-auto">
          <QRCodeSVG value={qrContent} size={180} title="Mã QR chuyển khoản" />
        </div>
      )}
      <dl className="min-w-0 flex-1 basis-72">
        <Row label="Ngân hàng">{bankAccount.bankName}</Row>
        <Row label="Số tài khoản" copy={bankAccount.accountNumber}>
          {bankAccount.accountNumber}
        </Row>
        <Row label="Chủ tài khoản">{bankAccount.accountName}</Row>
        <Row label="Số tiền" copy={String(bankAccount.amount)}>
          <span className="text-buy">{formatMoney(bankAccount.amount)}</span>
        </Row>
        <Row label="Nội dung" copy={bankAccount.transferContent}>
          {bankAccount.transferContent}
        </Row>
        {expiresAt && <Row label="Giữ hàng tới">{formatDateTime(expiresAt)}</Row>}
      </dl>
    </div>
  );
}

function Row({ label, copy, children }: { label: string; copy?: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-10 items-center gap-3 border-t first:border-t-0">
      <dt className="w-28 shrink-0 text-muted-foreground">{label}</dt>
      <dd className="min-w-0 flex-1 font-bold break-words">{children}</dd>
      {copy && (
        <Button
          variant="outline"
          size="sm"
          aria-label={`Chép ${label.toLowerCase()}`}
          onClick={() =>
            void navigator.clipboard.writeText(copy).then(
              () => toast.success(`Đã chép ${label.toLowerCase()}`),
              () => toast.error("Trình duyệt không cho chép, bạn chọn chữ rồi chép tay"),
            )
          }
        >
          Chép
        </Button>
      )}
    </div>
  );
}
