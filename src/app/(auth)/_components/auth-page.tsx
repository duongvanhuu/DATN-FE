import { type ReactNode, Suspense } from "react";

import { safeReturnTo } from "@/lib/return-to";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

type Props = {
  title: string;
  intro?: ReactNode;
  searchParams: SearchParams;
  children: (params: { returnTo: string; error?: string }) => ReactNode | Promise<ReactNode>;
};

/** Khung chung của các trang đăng nhập: tiêu đề hiện ngay, form chờ đọc xong địa chỉ. */
export function AuthPage({ title, intro, searchParams, children }: Props) {
  return (
    <>
      <h1 className="text-2xl font-bold">{title}</h1>
      {intro && <p className="mt-1 text-muted-foreground">{intro}</p>}
      <div className="mt-5">
        <Suspense fallback={<div className="h-72 animate-pulse rounded-md bg-muted" />}>
          <WithParams searchParams={searchParams}>{children}</WithParams>
        </Suspense>
      </div>
    </>
  );
}

async function WithParams({ searchParams, children }: Pick<Props, "searchParams" | "children">) {
  const { returnTo, error } = await searchParams;
  return children({ returnTo: safeReturnTo(returnTo), error: typeof error === "string" ? error : undefined });
}
