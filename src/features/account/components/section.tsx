import type { ReactNode } from "react";

/** Một mục trong trang tài khoản: tiêu đề bên trái, nút bên phải, nội dung ở dưới. */
export function Section({ title, description, action, children }: { title: string; description?: ReactNode; action?: ReactNode; children?: ReactNode }) {
  return (
    <section className="rounded-lg bg-card p-4 md:p-5">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0 flex-1 basis-56">
          <h2 className="text-base font-bold">{title}</h2>
          {description && <p className="mt-0.5 max-w-xl text-muted-foreground">{description}</p>}
        </div>
        {action}
      </div>
      <div className="mt-4 empty:hidden">{children}</div>
    </section>
  );
}

export const SectionSkeleton = () => <div className="h-64 animate-pulse rounded-lg bg-card" />;
