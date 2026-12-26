import { ClipboardList, Package } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

/** Việc khách hay làm ngay ở trang chủ. Phí ship, thanh toán, đổi trả đã có ở đầu trang và chân trang. */
const SHORTCUTS: { label: string; href: string; icon: ReactNode }[] = [
  { label: "Đọc vạch màu điện trở", href: "#vach-mau", icon: <ResistorIcon /> },
  { label: "Bộ học Arduino", href: "/danh-muc/bo-hoc-arduino", icon: <Package size={24} strokeWidth={1.8} /> },
  { label: "Mua số lượng", href: "/danh-muc/dien-tro-tu-dien", icon: <b className="font-display text-sm">100+</b> },
  { label: "Mua theo danh sách", href: "/tai-khoan/bom", icon: <ClipboardList size={24} strokeWidth={1.8} /> },
  { label: "Hàng mới về", href: "/tim-kiem?sort=newest", icon: <b className="font-display text-[13px]">MỚI</b> },
];

export function Shortcuts() {
  return (
    <nav aria-label="Lối tắt" className="wrap pt-2.5 max-sm:px-0">
      <ul className="flex bg-card px-1 sm:rounded-lg sm:px-2">
        {SHORTCUTS.map(({ label, href, icon }) => (
          <li key={label} className="min-w-0 flex-1">
            <Link href={href} className="flex flex-col items-center gap-1.5 px-1 py-3 text-center text-xs leading-tight hover:text-primary md:flex-row md:justify-center md:gap-2.5 md:text-left md:text-[13px]">
              <span className="flex size-[42px] shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-dark">{icon}</span>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ResistorIcon() {
  return (
    <svg aria-hidden="true" width="32" height="16" viewBox="0 0 32 16">
      <path d="M0 7h32v2H0z" fill="currentColor" />
      <rect x="5" y="1" width="22" height="14" rx="4" fill="#F3DDB3" />
      <path d="M9 1h2.5v14H9z" fill="#7A4520" />
      <path d="M13.5 1H16v14h-2.5z" fill="#111" />
      <path d="M18 1h2.5v14H18z" fill="#E8871E" />
    </svg>
  );
}
