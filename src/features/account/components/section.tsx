import type { ReactNode } from "react";

import { SectionHead } from "@/components/section-head";

/** Một mục trong trang tài khoản: tiêu đề bên trái, nút bên phải, nội dung ở dưới. */
export function Section({ title, description, action, children }: { title: string; description?: ReactNode; action?: ReactNode; children?: ReactNode }) {
  return (
    <section className="rounded-lg bg-card p-4 md:p-5">
      <SectionHead title={title} description={description} action={action} />
      <div className="mt-4 empty:hidden">{children}</div>
    </section>
  );
}

export const SectionSkeleton = () => <div className="h-64 animate-pulse rounded-lg bg-card" />;
