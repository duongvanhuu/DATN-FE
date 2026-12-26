"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { Bom, BomLine, BomLinePatch, BomSummary, PageMeta } from "@/lib/api-types";
import { toFormData } from "@/lib/files";

const bomsKey = ["boms"];
export const bomKey = (id: number) => [...bomsKey, id];

/** Các danh sách đã tải lên, mới sửa trước. */
export const useBoms = (page: number) =>
  useQuery<{ data: BomSummary[]; meta: PageMeta }, ApiError>({
    queryKey: [...bomsKey, "list", page],
    queryFn: () => unwrap(api.GET("/me/boms", { params: { query: { page, size: 20 } } })),
    placeholderData: keepPreviousData,
  });

/** Giá, tồn kho và món gợi ý đều tính lại mỗi lần mở. */
export const useBom = (id: number) =>
  useQuery<Bom, ApiError>({
    queryKey: bomKey(id),
    queryFn: async () => (await unwrap(api.GET("/me/boms/{bomId}", { params: { path: { bomId: id } } }))).data,
    staleTime: 0,
  });

export function useUploadBom() {
  const queryClient = useQueryClient();
  return useMutation<Bom, ApiError, File>({
    mutationFn: async (file) => (await unwrap(api.POST("/me/boms", { body: { file }, bodySerializer: toFormData }))).data,
    onSuccess: (bom) => {
      queryClient.setQueryData(bomKey(bom.id), bom);
      return queryClient.invalidateQueries({ queryKey: [...bomsKey, "list"] });
    },
  });
}

export function useDeleteBom() {
  const queryClient = useQueryClient();
  return useMutation<unknown, ApiError, number>({
    mutationFn: (bomId) => unwrap(api.DELETE("/me/boms/{bomId}", { params: { path: { bomId } } })),
    onSuccess: () => void toast.success("Đã xoá danh sách"),
    onError: (error) => void toast.error(error.message),
    onSettled: () => queryClient.invalidateQueries({ queryKey: [...bomsKey, "list"] }),
  });
}

/** Chọn món khác hoặc đổi số lượng của một dòng. Các lệnh chạy lần lượt, xong lệnh cuối thì tải lại để có tổng tiền mới. */
export function useUpdateBomLine(bomId: number) {
  const queryClient = useQueryClient();
  const queryKey = bomKey(bomId);
  const setLine = (lineNo: number, change: (line: BomLine) => BomLine) =>
    queryClient.setQueryData<Bom>(queryKey, (bom) => bom && { ...bom, lines: bom.lines.map((line) => (line.lineNo === lineNo ? change(line) : line)) });
  // Còn lệnh khác đang chờ thì câu trả lời này đã cũ, ghi vào là số khách vừa bấm nhảy lùi lại
  const isLast = () => queryClient.isMutating({ mutationKey: queryKey }) === 1;
  return useMutation<BomLine, ApiError, BomLinePatch & { lineNo: number }>({
    mutationKey: queryKey,
    scope: { id: `bom-${bomId}` },
    mutationFn: async ({ lineNo, ...body }) => (await unwrap(api.PATCH("/me/boms/{bomId}/lines/{lineNo}", { params: { path: { bomId, lineNo } }, body }))).data,
    onMutate: async ({ lineNo, quantity }) => {
      await queryClient.cancelQueries({ queryKey });
      if (quantity !== undefined) setLine(lineNo, (line) => ({ ...line, quantity }));
    },
    onSuccess: (line) => {
      if (isLast()) setLine(line.lineNo, () => line);
    },
    onError: (error) => void toast.error(error.fields?.[0]?.message ?? error.message),
    onSettled: () => {
      if (isLast()) return queryClient.invalidateQueries({ queryKey: bomsKey });
    },
  });
}
