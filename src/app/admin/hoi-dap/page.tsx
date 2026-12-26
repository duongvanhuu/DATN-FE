import type { Metadata } from "next";

import { QuestionList } from "@/features/content/admin/components/question-list";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Hỏi đáp sản phẩm" };
export const instant = false;

export default function QuestionsPage() {
  return (
    <>
      <AdminHeading title="Hỏi đáp sản phẩm" />
      <QuestionList />
    </>
  );
}
