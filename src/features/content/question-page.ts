import type { PageMeta, Question } from "@/lib/api-types";

export type QuestionPage = { data: Question[]; meta: PageMeta };

/** Số câu hỏi mỗi trang. Server dựng sẵn trang đầu cũng với số này. */
export const QUESTIONS_PER_PAGE = 5;
