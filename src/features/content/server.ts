import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { api, unwrap } from "@/lib/api-client";
import type { Policy, StoreInfo } from "@/lib/api-types";
import { nullIfNotFound } from "@/lib/not-found";

import { type QuestionPage, QUESTIONS_PER_PAGE } from "./question-page";

export async function getStore(): Promise<StoreInfo> {
  "use cache";
  cacheLife("hours");
  cacheTag("store");
  return (await unwrap(api.GET("/store"))).data;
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
