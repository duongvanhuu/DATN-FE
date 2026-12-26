import { Boxes, ClipboardList, Package, PackagePlus } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ResistorIcon } from "@/components/resistor-icon";

/** Việc khách hay làm ngay ở trang chủ. Phí ship, thanh toán, đổi trả đã có ở đầu trang và chân trang. */
const SHORTCUTS: { label: string; href: string; icon: ReactNode }[] = [
  { label: "Đọc vạch màu điện trở", href: "#vach-mau", icon: <ResistorIcon colors={["#7A4520", "#1A1A1A", "#E8761E", "#B8901F"]} /> },
  { label: "Bộ học Arduino", href: "/danh-muc/bo-hoc-arduino", icon: <Package size={22} strokeWidth={1.8} /> },
  { label: "Mua số lượng", href: "/danh-muc/dien-tro-tu-dien", icon: <Boxes size={22} strokeWidth={1.8} /> },
  { label: "Mua theo danh sách", href: "/tai-khoan/bom", icon: <ClipboardList size={22} strokeWidth={1.8} /> },
  { label: "Hàng mới về", href: "/tim-kiem?sort=newest", icon: <PackagePlus size={22} strokeWidth={1.8} /> },
];

/** Dải dưới đáy banner, cùng một khối với banner. */
export function Shortcuts() {
  return (
    <nav aria-label="Lối tắt" className="rounded-b-lg border-t bg-card">
      <ul className="flex">
        {SHORTCUTS.map(({ label, href, icon }) => (
          <li key={label} className="min-w-0 flex-1">
            <Link href={href} className="flex h-full flex-col items-center gap-1 px-1 py-2.5 md:px-2 text-center text-xs leading-tight hover:text-primary md:flex-row md:justify-center md:gap-2 md:text-left">
              <span className="flex h-6 shrink-0 items-center justify-center text-primary">{icon}</span>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
