/** @param value phần trăm, `null` là chưa biết còn bao lâu */
export function ProgressBar({ value, label }: { value: number | null; label: string }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value ?? undefined} className="h-2.5 overflow-hidden rounded-sm bg-muted">
      <div className={value === null ? "h-full w-2/5 animate-pulse bg-primary" : "h-full bg-primary transition-[width] duration-300"} style={value === null ? undefined : { width: `${value}%` }} />
    </div>
  );
}
