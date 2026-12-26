"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { api, ApiError, unwrap } from "@/lib/api-client";
import type { AdminQuestion, PageMeta } from "@/lib/api-types";
import { useAfterSave } from "@/lib/use-after-save";

import { writeQuestion } from "../questions";

const questionsKey = ["admin", "questions"];

type Query = { unanswered: boolean; page?: number; size?: number };

export const useAdminQuestions = (query: Query, enabled = true) =>
  useQuery<{ data: AdminQuestion[]; meta: PageMeta }, ApiError>({
    queryKey: [...questionsKey, query],
    queryFn: () => unwrap(api.GET("/admin/questions", { params: { query } })),
    placeholderData: keepPreviousData,
    refetchInterval: 60_000, // Trang mở cả ngày, câu hỏi mới phải tự hiện ra
    enabled,
  });

export const useWaitingQuestions = (enabled = true) => useAdminQuestions({ unanswered: true, size: 1 }, enabled).data?.meta.totalItems;

/** Nhân viên trả lời bằng đúng API của khách, server biết là nhân viên nhờ phiên đăng nhập. */
export function useAnswerQuestion() {
  const refresh = useAfterSave(questionsKey);
  return async ({ id, productSlug }: AdminQuestion, content: string) => {
    try {
      await writeQuestion(productSlug, { content, parentId: id });
    } catch (error) {
      // Backend không cho biết trước sản phẩm còn bán không, chỉ báo "Không tìm thấy" lúc gửi
      if (error instanceof ApiError && error.code === "NOT_FOUND") throw new ApiError(error.status, error.code, "Sản phẩm này đã ngừng bán nên không trả lời được nữa");
      throw error;
    }
    await refresh();
  };
}

/** Ẩn, hiện một câu hỏi hoặc một câu trả lời. Ẩn chứ không xoá, để còn biết ai viết và hiện lại được. */
export function useHideQuestion() {
  const queryClient = useQueryClient();
  const refresh = useAfterSave(questionsKey);
  return useMutation<unknown, ApiError, { id: number; isHidden: boolean }>({
    mutationFn: ({ id, isHidden }) => unwrap(api.PATCH("/admin/questions/{id}", { params: { path: { id } }, body: { isHidden } })),
    onSuccess: (_, { isHidden }) => {
      toast.success(isHidden ? "Đã ẩn, khách không còn thấy" : "Đã hiện lại");
      return refresh();
    },
    onError: (error) => {
      toast.error(error.message);
      return queryClient.invalidateQueries({ queryKey: questionsKey });
    },
  });
}
