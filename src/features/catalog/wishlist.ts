"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

import { useMe } from "@/features/account/hooks";
import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { PageMeta, ProductCard } from "@/lib/api-types";
import { withReturnTo } from "@/lib/return-to";
import { useSharedQuery } from "@/lib/use-shared-query";

const wishlistKey = ["wishlist"];
const idsKey = [...wishlistKey, "ids"];

/**
 * Mã mọi món đã lưu, để tô trái tim. Trang danh mục dùng chung cho mọi khách nên không có sẵn thông tin này.
 * Hồ sơ do đầu trang tải, ở đây chỉ đọc nhờ: chưa có hồ sơ nghĩa là khách vãng lai, khỏi hỏi để không nhận 401 ở mọi trang.
 */
function useWishlistIds() {
  const isSignedIn = useMe(false).data !== undefined;
  return useSharedQuery<number[], string[]>({
    queryKey: idsKey,
    queryFn: async () => (await unwrap(api.GET("/me/wishlist/ids"))).data,
    enabled: isSignedIn,
    staleTime: 5 * 60_000,
  }).data;
}

/** Trái tim đổi màu ngay khi bấm. Chưa đăng nhập thì sang trang đăng nhập rồi quay lại đúng trang đang xem. */
export function useWishlistToggle(productId: number) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const isSaved = useWishlistIds()?.includes(productId) ?? false;

  const { mutate } = useMutation<unknown, ApiError, boolean>({
    // Bấm nhanh hai lần thì hai lệnh chạy lần lượt, lệnh sau quyết định
    mutationKey: wishlistKey,
    scope: { id: "wishlist" },
    mutationFn: (save) => {
      const params = { params: { path: { productId } } };
      return save ? unwrap(api.PUT("/me/wishlist/{productId}", params)) : unwrap(api.DELETE("/me/wishlist/{productId}", params));
    },
    onMutate: async (save) => {
      await queryClient.cancelQueries({ queryKey: idsKey });
      queryClient.setQueryData<number[]>(idsKey, (ids) => ids && (save ? [...ids, productId] : ids.filter((id) => id !== productId)));
    },
    onError: (error) => {
      if (error.status !== 401) return void toast.error(error.message);
      toast.info("Đăng nhập để lưu món yêu thích");
      router.push(withReturnTo("/dang-nhap", search ? `${pathname}?${search}` : pathname));
    },
    onSettled: () => {
      // Còn lệnh đang chờ mà tải lại thì trái tim vừa bấm nhảy về màu cũ
      if (queryClient.isMutating({ mutationKey: wishlistKey }) === 1) return queryClient.invalidateQueries({ queryKey: wishlistKey });
    },
  });
  return { isSaved, toggle: () => mutate(!isSaved) };
}

/** Món đã lưu mà còn bán, mới lưu trước. */
export const useWishlist = (page: number) =>
  useQuery<{ data: ProductCard[]; meta: PageMeta }, ApiError>({
    queryKey: [...wishlistKey, "list", page],
    queryFn: () => unwrap(api.GET("/me/wishlist", { params: { query: { page, size: 20 } } })),
    placeholderData: keepPreviousData,
  });
