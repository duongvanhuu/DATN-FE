import { type LucideIcon, PackageOpen, Phone, RefreshCcw, ShieldCheck, Store, Truck } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import type { PickupLocation, StoreInfo } from "@/lib/api-types";
import { formatMoney } from "@/lib/format";

/** Cách nhận hàng và những điều cửa hàng cam kết, cùng một chỗ ngay dưới nút mua. */
export function DeliveryInfo({ store, pickup, warrantyMonths }: { store: StoreInfo; pickup: PickupLocation[]; warrantyMonths: number }) {
  return (
    <section aria-label="Giao hàng và cam kết" className="bg-card px-4 py-2 text-[13px]">
      <ul>
        <Line icon={Truck} title="Giao tận nơi">
          <span className="block">
            {store.freeShippingThreshold ? `Miễn phí khi đơn từ ${formatMoney(store.freeShippingThreshold)}. ` : ""}
            <Link href="/chinh-sach/giao-hang" className="text-link hover:underline">
              Xem phí ship
            </Link>
          </span>
        </Line>
        {pickup.length > 0 && (
          <Line icon={Store} title="Nhận tại cửa hàng">
            <span className="block">{pickup.length === 1 ? `${pickup[0].name}, ${pickup[0].address}` : `${pickup.map((place) => place.name).join(", ")}. Chọn nơi lấy lúc đặt hàng`}</span>
          </Line>
        )}
        <Line icon={Phone} title="Đặt qua điện thoại">
          {" "}
          <a href={`tel:${store.hotline}`} className="text-link hover:underline">
            {store.hotline}
          </a>
        </Line>
      </ul>
      <ul className="mt-1 border-t pt-1">
        <Line icon={PackageOpen} title="Được mở hộp kiểm hàng" />
        <Line icon={RefreshCcw} title="Sai mã, lỗi thì được đổi.">
          {" "}
          <Link href="/chinh-sach/doi-tra" className="text-link hover:underline">
            Cách đổi trả
          </Link>
        </Line>
        <Line icon={ShieldCheck} title={warrantyMonths > 0 ? `Bảo hành ${warrantyMonths} tháng.` : "Kiểm tra khi nhận."}>
          {" "}
          <Link href="/chinh-sach/bao-hanh" className="text-link hover:underline">
            Điều kiện
          </Link>
        </Line>
      </ul>
    </section>
  );
}

function Line({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children?: ReactNode }) {
  return (
    <li className="flex gap-3 py-1.5 leading-snug">
      <Icon size={18} strokeWidth={1.7} className="mt-px shrink-0 text-primary" aria-hidden="true" />
      <span>
        <span className="font-medium">{title}</span>
        <span className="text-muted-foreground">{children}</span>
      </span>
    </li>
  );
}
