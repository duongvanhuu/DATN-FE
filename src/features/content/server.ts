import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";

import { api, ApiError, unwrap } from "@/lib/api-client";
import type { PickupLocation, Policy, StoreInfo } from "@/lib/api-types";
import { nullIfNotFound } from "@/lib/not-found";

import { type QuestionPage, QUESTIONS_PER_PAGE } from "./question-page";
import { type Query, readablePath, withQuery } from "./redirects";

export async function getStore(): Promise<StoreInfo> {
  "use cache";
  cacheLife("hours");
  cacheTag("store");
  return (await unwrap(api.GET("/store"))).data;
}

/** Nơi khách tới lấy hàng. Cùng nguồn với bước chọn nơi nhận ở giỏ hàng, để trang sản phẩm và giỏ không nói hai địa chỉ khác nhau. */
export async function getPickupLocations(): Promise<PickupLocation[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("store");
  return (await unwrap(api.GET("/pickup-locations"))).data;
}

export async function getPolicy(type: Policy["type"]): Promise<Policy | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("policies");
  return nullIfNotFound(async () => (await unwrap(api.GET("/policies/{type}", { params: { path: { type } } }))).data);
}

/** Trang đầu của phần hỏi đáp, để Google đọc được. Cùng thẻ với sản phẩm nên nhân viên trả lời hay ẩn câu nào là làm mới luôn. */
export async function getQuestions(slug: string): Promise<QuestionPage> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  const page = await nullIfNotFound(() => unwrap(api.GET("/products/{slug}/questions", { params: { path: { slug }, query: { size: QUESTIONS_PER_PAGE } } })));
  return page ?? { data: [], meta: { page: 1, size: QUESTIONS_PER_PAGE, totalItems: 0, totalPages: 0 } };
}

/** Không lưu lại, để nhân viên vừa thêm là có hiệu lực. `cache` chỉ gộp hai lần hỏi (tiêu đề, nội dung) của cùng một lượt mở trang. */
const getNewPath = cache(async (path: string): Promise<string | null> => {
  try {
    return (await unwrap(api.GET("/redirects", { params: { query: { path } } }))).data.newPath;
  } catch (error) {
    // 404 là chưa dời đi đâu. 400 là địa chỉ bot gõ bừa, quá dài hoặc có ký tự lạ
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) return null;
    throw error;
  }
});

/**
 * Không có gì để hiện ở địa chỉ này: trang đã dời thì đưa khách sang chỗ mới, không thì báo 404.
 * Phải gọi cả trong `generateMetadata`. Bot chỉ chờ tới khi có tiêu đề, nên quyết định ở đó thì Google mới nhận được mã 308, 404 thật.
 */
export async function movedOrNotFound(path: string, searchParams: Promise<Query>): Promise<never> {
  const newPath = await getNewPath(readablePath(path));
  if (newPath) permanentRedirect(withQuery(newPath, await searchParams));
  notFound();
}
