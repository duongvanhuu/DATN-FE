import type { ReactNode } from "react";

export function AdminHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-3 flex min-h-10 flex-wrap items-center justify-between gap-2">
      <h1 className="text-xl font-bold">{title}</h1>
      {children}
    </div>
  );
}
