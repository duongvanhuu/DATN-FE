import { cn } from "cn";

const STRIPES = [8, 12.5, 17, 21.5];

/** Con điện trở nhỏ đúng màu vạch của trị số, để khách so với con đang cầm trên tay. `colors` lấy từ bandColors. */
export function ResistorIcon({ colors, className, isLoading = false }: { colors: string[]; className?: string; isLoading?: boolean }) {
  return (
    <svg aria-hidden="true" width="32" height="14" viewBox="0 0 32 14" className={cn("shrink-0", className)}>
      <path d="M0 6h32v2H0z" fill="#a9b0b3" />
      <rect x="4" y="1" width="24" height="12" rx="4" fill="#ebd3a4" />
      {STRIPES.map((x, i) => (
        <rect key={x} x={x} y="1" width="3" height="12" fill={colors[i]} className={cn(isLoading && "animate-band motion-reduce:animate-none")} style={isLoading ? { animationDelay: `${i * 140}ms` } : undefined} />
      ))}
    </svg>
  );
}

/** Đang tải: bốn vạch của logo lần lượt sáng lên. */
export function LoadingBands({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[13px] text-muted-foreground">
      <ResistorIcon isLoading colors={["#1E8E5A", "#7A4520", "#D0241B", "#C8961E"]} className="h-[18px] w-[41px]" />
      {label}
    </span>
  );
}
