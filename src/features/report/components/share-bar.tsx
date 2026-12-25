/** Thanh ngang so độ lớn giữa các dòng. Con số đã ghi bên cạnh nên trình đọc màn hình bỏ qua thanh này. */
export const ShareBar = ({ percent }: { percent: number }) => (
  <div aria-hidden className="mt-1.5 h-2 bg-muted">
    <div className="h-full rounded-r-sm bg-primary" style={{ width: `${Math.max(percent, 0)}%` }} />
  </div>
);
