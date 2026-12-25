import { cn } from "cn";

/** Con điện trở bốn vạch: xanh lá, nâu, đỏ, vàng kim đọc là 5, 1, 2, sai số 5%, tức 5,1 kΩ. */
function Resistor({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 28" className={className} aria-hidden="true">
      <path d="M2 14h60" stroke="#C9D2CC" strokeWidth="3" strokeLinecap="round" />
      <rect x="9" y="2" width="46" height="24" rx="8" fill="#F3DFB8" />
      <path d="M17 2h5v24h-5z" fill="#1E8E5A" />
      <path d="M25 2h5v24h-5z" fill="#7A4520" />
      <path d="M33 2h5v24h-5z" fill="#D0241B" />
      <path d="M43 2h5v24h-5z" fill="#C8961E" />
    </svg>
  );
}

/** Chữ lấy màu của khối bao ngoài: trắng trên đầu trang, xanh trên nền trắng. */
export function Logo({ className, tagline = true }: { className?: string; tagline?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2 whitespace-nowrap", className)}>
      <Resistor className="h-[25px] w-[58px]" />
      <span className="flex flex-col">
        <span className="text-2xl leading-[1.1] font-black">Bốn Vạch</span>
        {tagline && <span className="text-xs leading-tight opacity-85">linh kiện điện tử</span>}
      </span>
    </span>
  );
}
