"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { useMe } from "@/features/account/hooks";
import { email as emailSchema } from "@/features/account/schemas";
import { api, type ApiError, unwrap } from "@/lib/api-client";

/** Để lại email, có hàng thì nhận đúng một thư. Không cần đăng nhập, đăng nhập rồi thì điền sẵn email. */
export function StockAlertForm({ variantId }: { variantId: number }) {
  const queryClient = useQueryClient();
  const savedEmail = useMe(false).data?.email ?? "";
  const [typed, setTyped] = useState<string | null>(null);
  const [invalid, setInvalid] = useState<string | null>(null);
  const email = (typed ?? savedEmail).trim();

  const alert = useMutation<unknown, ApiError, string>({
    mutationFn: (body) => unwrap(api.POST("/variants/{variantId}/stock-alerts", { params: { path: { variantId } }, body: { email: body } })),
    // Một lý do bị từ chối là hàng vừa về: hỏi lại tồn thì khối mua tự hiện nút mua
    onError: () => queryClient.invalidateQueries({ queryKey: ["offers"] }),
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const problem = emailSchema.safeParse(email).error?.issues[0]?.message ?? null;
    setInvalid(problem);
    if (!problem) alert.mutate(email);
  };

  if (alert.isSuccess) {
    return (
      <p role="status" className="mt-2 text-primary">
        Đã ghi lại. Có hàng thì cửa hàng gửi một email tới <b className="wrap-anywhere">{alert.variables}</b>.
      </p>
    );
  }
  const error = invalid ?? alert.error?.fields[0]?.message ?? alert.error?.message;
  return (
    <form onSubmit={submit} noValidate className="mt-2">
      <div className="flex gap-2">
        <input
          type="email"
          autoComplete="email"
          aria-label="Email nhận tin khi có hàng"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "loi-bao-hang" : undefined}
          placeholder="Email của bạn"
          value={typed ?? savedEmail}
          onChange={(event) => setTyped(event.target.value)}
          className="h-11 min-w-0 flex-1 rounded-md border border-input bg-card px-3 text-base md:text-sm"
        />
        <Button type="submit" className="h-11" disabled={alert.isPending}>
          Báo khi có hàng
        </Button>
      </div>
      {error && (
        <p id="loi-bao-hang" role="alert" className="mt-1 text-[13px] text-buy">
          {error}
        </p>
      )}
    </form>
  );
}
