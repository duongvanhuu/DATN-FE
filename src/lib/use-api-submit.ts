"use client";

import { useState } from "react";
import type { FieldValues, UseFormSetError } from "react-hook-form";

import { ApiError } from "./api-client";
import { applyApiError } from "./form-errors";

/**
 * Gửi form và lo phần lỗi: lỗi của từng ô hiện ngay dưới ô đó, lỗi còn lại nằm ở `formError`.
 *
 *   const { formError, submit } = useApiSubmit(setError);
 *   const onSubmit = handleSubmit((body) => submit(async () => { await unwrap(api.POST(...)); toast.success("Đã lưu"); }));
 */
export function useApiSubmit<T extends FieldValues>(setError: UseFormSetError<T>, initialError: string | null = null) {
  const [formError, setFormError] = useState(initialError);

  /** @param onError việc làm thêm khi gặp một mã lỗi cụ thể */
  const submit = async (action: () => Promise<unknown>, onError?: (error: ApiError) => void) => {
    setFormError(null);
    try {
      await action();
    } catch (error) {
      if (error instanceof ApiError) onError?.(error);
      setFormError(applyApiError(error, setError));
    }
  };

  return { formError, submit };
}
