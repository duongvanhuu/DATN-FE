import type { ReactNode } from "react";

/** Khung báo trang trống, không tìm thấy, hoặc lỗi. Luôn kèm một việc khách làm tiếp được. */
export function Notice({ title, children, action, heading: Heading = "h1" }: { title: string; children?: ReactNode; action?: ReactNode; heading?: "h1" | "h2" }) {
  return (
    <div className="rounded-lg bg-card px-5 py-11 text-center">
      <Heading className="text-lg font-medium">{title}</Heading>
      {children && <div className="mx-auto mt-1.5 max-w-xl text-muted-foreground">{children}</div>}
      {action && <div className="mt-4 flex flex-wrap justify-center gap-2">{action}</div>}
    </div>
  );
}
