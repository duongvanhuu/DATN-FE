"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { type ComponentProps, useId } from "react";

import { api, type ApiError, unwrap } from "@/lib/api-client";

const getPolicyId = async (type: "TERMS" | "PRIVACY") => (await unwrap(api.GET("/policies/{type}", { params: { path: { type } } }))).data.id;

/** Mã hai bản chính sách đang áp dụng. Hỏi thẳng backend, không lấy bản lưu ở server, vì bản cũ sẽ bị từ chối với lỗi POLICY_OUTDATED. */
export function useSignupPolicies() {
  return useQuery<number[], ApiError>({
    queryKey: ["signup-policies"],
    queryFn: () => Promise.all([getPolicyId("TERMS"), getPolicyId("PRIVACY")]),
    staleTime: 0,
  });
}

export function ConsentField({ error, ...input }: ComponentProps<"input"> & { error?: string }) {
  const errorId = useId();
  return (
    <div>
      <label className="flex gap-3 text-[13px] leading-relaxed">
        <input type="checkbox" className="mt-0.5 size-[18px] shrink-0 accent-primary" aria-invalid={error ? true : undefined} aria-describedby={error ? errorId : undefined} {...input} />
        <span>
          Tôi đã đọc và đồng ý với{" "}
          <Link href="/chinh-sach/dieu-khoan" target="_blank" className="text-link underline">
            Điều khoản sử dụng
          </Link>{" "}
          và{" "}
          <Link href="/chinh-sach/bao-mat" target="_blank" className="text-link underline">
            Chính sách bảo mật
          </Link>
        </span>
      </label>
      {error && (
        <p id={errorId} className="mt-1 text-[13px] text-buy">
          {error}
        </p>
      )}
    </div>
  );
}
