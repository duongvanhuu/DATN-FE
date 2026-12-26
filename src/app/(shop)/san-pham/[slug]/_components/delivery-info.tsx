import { type LucideIcon, PackageOpen, Phone, RefreshCcw, ShieldCheck, Store, Truck } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import type { PickupLocation, StoreInfo } from "@/lib/api-types";
import { formatMoney } from "@/lib/format";

export function DeliveryInfo({ store, pickup }: { store: StoreInfo; pickup: PickupLocation[] }) {
  return (
    <section aria-label="Cách nhận hàng" className="bg-card px-4 py-1 text-[13px] md:rounded-lg">
      <ul className="divide-y">
        <Line icon={Truck} title="Giao tận nơi">
          {store.freeShippingThreshold ? `Miễn phí khi đơn từ ${formatMoney(store.freeShippingThreshold)}. ` : ""}
          <Link href="/chinh-sach/giao-hang" className="text-link hover:underline">
            Xem phí ship
          </Link>
        </Line>
        {pickup.length > 0 && (
          <Line icon={Store} title="Nhận tại cửa hàng">
            {pickup.length === 1 ? `${pickup[0].name}, ${pickup[0].address}` : `${pickup.map((place) => place.name).join(", ")}. Chọn nơi lấy lúc đặt hàng`}
          </Line>
        )}
        <Line icon={Phone} title="Đặt qua điện thoại">
          Gọi{" "}
          <a href={`tel:${store.hotline}`} className="text-link hover:underline">
            {store.hotline}
          </a>
        </Line>
      </ul>
    </section>
  );
}

/** Những điều cửa hàng cam kết, lấy từ chính sách đang áp dụng. */
export function Promises({ warrantyMonths }: { warrantyMonths: number }) {
  return (
    <section aria-label="Cam kết" className="bg-card px-4 py-1 text-[13px] md:rounded-lg">
      <ul className="grid gap-x-6 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3 max-sm:divide-y">
        <Line icon={PackageOpen} title="Được mở hộp kiểm hàng">
          Đếm số món, xem đúng mã
        </Line>
        <Line icon={RefreshCcw} title="Sai mã, lỗi thì được đổi">
          <Link href="/chinh-sach/doi-tra" className="text-link hover:underline">
            Xem cách đổi trả
          </Link>
        </Line>
        <Line icon={ShieldCheck} title={warrantyMonths > 0 ? `Bảo hành ${warrantyMonths} tháng` : "Kiểm tra khi nhận"}>
          <Link href="/chinh-sach/bao-hanh" className="text-link hover:underline">
            Xem điều kiện bảo hành
          </Link>
        </Line>
      </ul>
    </section>
  );
}

function Line({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-3 py-3 leading-snug">
      <Icon size={21} strokeWidth={1.7} className="mt-px shrink-0 text-primary" aria-hidden="true" />
      <span>
        <span className="block font-medium">{title}</span>
        <span className="text-muted-foreground">{children}</span>
      </span>
    </li>
  );
}
