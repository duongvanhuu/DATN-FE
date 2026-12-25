import type { FieldPath, FieldValues, UseFormSetError } from "react-hook-form";

import { ApiError } from "./api-client";

/** Đưa lỗi từng trường của backend xuống dưới đúng ô. Trả về câu báo chung nếu không gắn được vào ô nào. */
export function applyApiError<T extends FieldValues>(error: unknown, setError: UseFormSetError<T>): string | null {
  if (!(error instanceof ApiError)) throw error;
  if (!error.fields?.length) return error.message;
  error.fields.forEach((f, i) => setError(f.field as FieldPath<T>, { message: f.message }, { shouldFocus: i === 0 }));
  return null;
}
