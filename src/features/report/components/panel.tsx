import type { UseQueryResult } from "@tanstack/react-query";
import { cn } from "cn";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import type { ApiError } from "@/lib/api-client";

type Props<T> = {
  title: string;
  /** Nút hoặc link ở góc phải tiêu đề */
  action?: ReactNode;
  query: UseQueryResult<T, ApiError>;
  isEmpty: (data: T) => boolean;
  empty: ReactNode;
  className?: string;
  children: (data: T) => ReactNode;
};

/** Một khối tự tải số của nó. Khối này hỏng thì các khối khác vẫn xem được, và lỗi không bao giờ hiện thành số 0. */
export function Panel<T>({ title, action, query: { data, error, isPlaceholderData, refetch }, isEmpty, empty, className, children }: Props<T>) {
  return (
    <section className={cn("min-w-0 rounded-lg bg-card p-4", className)}>
      <div className="mb-3 flex min-h-8 flex-wrap items-center justify-between gap-2">
        <h2 className="font-medium">{title}</h2>
        {action}
      </div>
      {error ? (
        <LoadError error={error} onRetry={() => void refetch()} />
      ) : data === undefined ? (
        <div className="h-52 animate-pulse rounded-md bg-muted" />
      ) : (
        <div className={cn(isPlaceholderData && "opacity-60")}>{isEmpty(data) ? <p className="py-10 text-center text-muted-foreground">{empty}</p> : children(data)}</div>
      )}
    </section>
  );
}

export function LoadError({ error, onRetry }: { error: ApiError; onRetry: () => void }) {
  return (
    <p role="alert" className="flex flex-wrap items-center gap-3 text-buy">
      {error.message}
      <Button variant="plain" size="sm" onClick={onRetry} className="text-foreground">
        Tải lại
      </Button>
    </p>
  );
}
