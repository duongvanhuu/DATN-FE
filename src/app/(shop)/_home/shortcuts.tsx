import { Banknote, ClipboardList, Package, RefreshCcw, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

const SHORTCUTS: { label: string; href: string; color: string; icon: ReactNode }[] = [
  { label: "Đọc vạch màu điện trở", href: "#vach-mau", color: "#1d5fa8", icon: <ResistorIcon /> },
  { label: "Bộ học Arduino", href: "/danh-muc/bo-hoc-arduino", color: "#0b6b4a", icon: <Package size={24} strokeWidth={1.8} /> },
  { label: "Mua số lượng", href: "/danh-muc/dien-tro-tu-dien", color: "#7a3e9d", icon: <b className="font-display text-sm">100+</b> },
  { label: "Mua theo danh sách", href: "/tai-khoan/bom", color: "#5b6b1e", icon: <ClipboardList size={24} strokeWidth={1.8} /> },
  { label: "Hàng mới về", href: "/tim-kiem?sort=newest", color: "#0e7c7b", icon: <b className="font-display text-[13px]">MỚI</b> },
  { label: "Phí ship", href: "/chinh-sach/giao-hang", color: "#d0241b", icon: <Truck size={24} strokeWidth={1.8} /> },
  { label: "Cách thanh toán", href: "/chinh-sach/thanh-toan", color: "#c96a00", icon: <Banknote size={24} strokeWidth={1.8} /> },
  { label: "Kiểm hàng, đổi trả", href: "/chinh-sach/doi-tra", color: "#c2417c", icon: <RefreshCcw size={23} strokeWidth={1.8} /> },
  { label: "Bảo hành", href: "/chinh-sach/bao-hanh", color: "#4a5d6b", icon: <ShieldCheck size={24} strokeWidth={1.8} /> },
];

export function Shortcuts() {
  return (
    <nav aria-label="Lối tắt" className="wrap pt-2.5 max-sm:px-0">
      <ul className="no-scrollbar flex gap-1 overflow-x-auto bg-card px-2 pt-3.5 pb-3 sm:rounded-lg">
        {SHORTCUTS.map(({ label, href, color, icon }) => (
          <li key={label} className="min-w-[74px] flex-1">
            <Link href={href} className="flex flex-col items-center gap-1.5 text-center text-xs leading-tight hover:text-primary">
              <span className="flex size-[42px] items-center justify-center rounded-[14px] text-white" style={{ backgroundColor: color }}>
                {icon}
              </span>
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
      <path d="M0 7h32v2H0z" fill="#fff" />
      <rect x="5" y="1" width="22" height="14" rx="4" fill="#F3DDB3" />
      <path d="M9 1h2.5v14H9z" fill="#7A4520" />
      <path d="M13.5 1H16v14h-2.5z" fill="#111" />
      <path d="M18 1h2.5v14H18z" fill="#E8871E" />
    </svg>
  );
}
