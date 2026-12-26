"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { type ReactNode, useSyncExternalStore } from "react";
import { Toaster } from "sonner";

import { ApiError } from "@/lib/api-client";

/** Mất mạng hoặc backend hỏng thì thử lại. Lỗi 4xx như "không có quyền" thử lại vẫn vậy, chỉ làm người dùng chờ. */
const shouldRetry = (count: number, error: Error) => count < 2 && !(error instanceof ApiError && error.status >= 400 && error.status < 500);

let browserClient: QueryClient | undefined;

function getQueryClient() {
  const make = () => new QueryClient({ defaultOptions: { queries: { staleTime: 30_000, retry: shouldRetry } } });
  if (typeof window === "undefined") return make();
  return (browserClient ??= make());
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={getQueryClient()}>
      <NuqsAdapter>{children}</NuqsAdapter>
      <Notifications />
      <ReactQueryDevtools />
    </QueryClientProvider>
  );
}

const phone = "(max-width: 600px)"; // Sonner cũng đổi sang lời báo rộng hết màn hình ở mức này

/** Lời báo không được che ô tìm và giỏ hàng: máy tính nằm dưới đầu trang, điện thoại nằm trên thanh mua ở đáy. */
function Notifications() {
  const isPhone = useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(phone);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(phone).matches,
    () => false,
  );
  return <Toaster position={isPhone ? "bottom-center" : "top-right"} offset={{ top: 124 }} mobileOffset={{ bottom: "calc(72px + env(safe-area-inset-bottom))" }} />;
}
