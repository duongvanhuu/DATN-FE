"use client";

import { useMutation } from "@tanstack/react-query";
import { type ComponentProps, useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { api, ApiError, unwrap } from "@/lib/api-client";
import type { VerificationRequest } from "@/lib/api-types";

type Props = Omit<ComponentProps<typeof TextField>, "label" | "action"> & {
  purpose: VerificationRequest["purpose"];
  /** Trả email để gửi mã, hoặc null khi ô email đang sai. */
  getEmail: () => Promise<string | null>;
};

/** Ô nhập mã 6 số kèm nút gửi mã vào email. */
export function CodeField({ purpose, getEmail, ...input }: Props) {
  const [secondsLeft, setSecondsLeft] = useState(0);
  const isWaiting = secondsLeft > 0;

  useEffect(() => {
    if (!isWaiting) return;
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [isWaiting]);

  const send = useMutation({
    mutationFn: async () => {
      const email = await getEmail();
      if (!email) return;
      const { data } = await unwrap(api.POST("/auth/verification-codes", { body: { purpose, email } }));
      setSecondsLeft(data.resendAfterSeconds);
      toast.success(`Đã gửi mã tới ${email}. Không thấy thì xem trong mục thư rác.`);
    },
    onError: (error) => {
      const wait = error instanceof ApiError ? Number(error.details?.retryAfterSeconds) : NaN;
      if (wait > 0) setSecondsLeft(wait);
      toast.error(error.message);
    },
  });

  return (
    <TextField
      label="Mã xác minh"
      inputMode="numeric"
      autoComplete="one-time-code"
      maxLength={6}
      required
      {...input}
      action={
        <Button variant="outline" className="h-11 min-w-28 tabular-nums" disabled={isWaiting || send.isPending} onClick={() => send.mutate()}>
          {isWaiting ? `Gửi lại (${secondsLeft})` : "Gửi mã"}
        </Button>
      }
    />
  );
}
