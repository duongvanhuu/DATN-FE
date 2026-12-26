"use client";

import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { Question, QuestionInput } from "@/lib/api-types";

import { type QuestionPage, QUESTIONS_PER_PAGE } from "./question-page";

const questionsKey = (slug: string) => ["questions", slug];

export const useQuestions = (slug: string, page: number, initial: QuestionPage) =>
  useQuery<QuestionPage, ApiError>({
    queryKey: [...questionsKey(slug), page],
    queryFn: () => unwrap(api.GET("/products/{slug}/questions", { params: { path: { slug }, query: { page, size: QUESTIONS_PER_PAGE } } })),
    placeholderData: page === 1 ? initial : keepPreviousData,
  });

export const writeQuestion = async (slug: string, body: QuestionInput): Promise<Question> => (await unwrap(api.POST("/products/{slug}/questions", { params: { path: { slug } }, body }))).data;

/** Hỏi, hoặc trả lời khi có `parentId`. Gửi xong thì tải lại danh sách, để thấy cả câu người khác vừa viết. */
export function useAskQuestion(slug: string) {
  const queryClient = useQueryClient();
  return async (body: QuestionInput) => {
    await writeQuestion(slug, body);
    await queryClient.invalidateQueries({ queryKey: questionsKey(slug) });
  };
}
