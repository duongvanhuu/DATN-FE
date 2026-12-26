import { ClipboardList, Package } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ResistorIcon } from "@/components/resistor-icon";

/** Việc khách hay làm ngay ở trang chủ. Phí ship, thanh toán, đổi trả đã có ở đầu trang và chân trang. */
const SHORTCUTS: { label: string; href: string; icon: ReactNode }[] = [
  { label: "Đọc vạch màu điện trở", href: "#vach-mau", icon: <ResistorIcon colors={["#7A4520", "#1A1A1A", "#E8761E", "#B8901F"]} /> },
  { label: "Bộ học Arduino", href: "/danh-muc/bo-hoc-arduino", icon: <Package size={24} strokeWidth={1.8} /> },
  { label: "Mua số lượng", href: "/danh-muc/dien-tro-tu-dien", icon: <b className="font-display text-sm">100+</b> },
  { label: "Mua theo danh sách", href: "/tai-khoan/bom", icon: <ClipboardList size={24} strokeWidth={1.8} /> },
  { label: "Hàng mới về", href: "/tim-kiem?sort=newest", icon: <b className="font-display text-[13px]">MỚI</b> },
];

export function Shortcuts() {
  return (
    <nav aria-label="Lối tắt" className="wrap pt-3 max-sm:px-0">
      <ul className="flex bg-card px-1 sm:rounded-lg sm:px-2">
        {SHORTCUTS.map(({ label, href, icon }) => (
          <li key={label} className="min-w-0 flex-1">
            <Link href={href} className="flex flex-col items-center gap-1.5 px-1 py-3 text-center text-xs leading-tight hover:text-primary md:flex-row md:justify-center md:gap-3 md:text-left md:text-[13px]">
              <span className="flex size-[42px] shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-dark">{icon}</span>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
