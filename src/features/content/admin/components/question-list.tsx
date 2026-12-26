"use client";

import { cn } from "cn";
import { parseAsInteger, parseAsStringLiteral, useQueryStates } from "nuqs";
import { type ReactNode, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { StatusTabs } from "@/components/ui/status-tabs";
import { FormError } from "@/components/ui/text-field";
import type { AdminQuestion } from "@/lib/api-types";
import { formatDateTime } from "@/lib/format";

import { QuestionForm } from "../../components/question-form";
import { useAdminQuestions, useAnswerQuestion, useHideQuestion, useWaitingQuestions } from "../questions";

const params = { view: parseAsStringLiteral(["tat-ca"]), page: parseAsInteger.withDefault(1) };

/** Mở ra là thấy ngay các câu đang chờ, vì đó là việc phải làm. */
export function QuestionList() {
  const [{ view, page }, setFilter] = useQueryStates(params, { history: "push", urlKeys: { view: "xem", page: "trang" } });
  const { data, error, isPlaceholderData } = useAdminQuestions({ unanswered: view === null, page, size: 20 });
  const waiting = useWaitingQuestions();
  return (
    <>
      <StatusTabs
        label="Câu hỏi"
        tabs={[
          { value: null, label: "Chờ trả lời", count: waiting },
          { value: "tat-ca", label: "Tất cả" },
        ]}
        current={view}
        onChange={(next) => void setFilter({ view: next, page: null })}
      />
      <FormError className="mb-3">{error?.message}</FormError>
      {!data && !error && <div className="h-96 animate-pulse rounded-lg bg-card" />}
      {data && (
        <div className={cn(isPlaceholderData && "opacity-60")}>
          <Questions
            key={`${view} ${page}`}
            listed={data.data}
            hint={view === null && "Câu chờ lâu nhất đứng đầu. Khách khác trả lời rồi thì vẫn nằm ở đây, cho tới khi cửa hàng xác nhận."}
            empty={
              <EmptyList meta={data.meta} onFirstPage={() => void setFilter({ page: null })} title={view === null ? "Không còn câu nào chờ trả lời" : "Chưa có khách nào hỏi"}>
                {view === null && "Câu hỏi ở sản phẩm đã ngừng bán không nằm ở đây."}
              </EmptyList>
            }
          />
          {data.data.length > 0 && <Pager meta={data.meta} onPage={(next) => void setFilter({ page: next })} />}
        </div>
      )}
    </>
  );
}

function Questions({ listed, hint, empty }: { listed: AdminQuestion[]; hint: ReactNode; empty: ReactNode }) {
  // Danh sách tự tải lại mỗi phút. Câu đang trả lời dở mà người khác vừa trả lời thì rời danh sách, chữ đang gõ không được mất theo
  const [opened, setOpened] = useState<AdminQuestion[]>([]);
  const isIn = (list: AdminQuestion[], { id }: AdminQuestion) => list.some((question) => question.id === id);
  const questions = [...opened.filter((question) => !isIn(listed, question)), ...listed];
  if (questions.length === 0) return empty;
  return (
    <>
      {hint && <p className="mb-2 text-[13px] text-muted-foreground">{hint}</p>}
      <ul className="flex flex-col gap-3">
        {questions.map((question) => (
          <li key={question.id} className="rounded-lg bg-card p-4">
            <QuestionCard
              question={question}
              isListed={isIn(listed, question)}
              isOpen={isIn(opened, question)}
              onOpen={() => setOpened((list) => [...list, question])}
              onClose={() => setOpened((list) => list.filter(({ id }) => id !== question.id))}
            />
          </li>
        ))}
      </ul>
    </>
  );
}

type CardProps = { question: AdminQuestion; isListed: boolean; isOpen: boolean; onOpen: () => void; onClose: () => void };

function QuestionCard({ question, isListed, isOpen, onOpen, onClose }: CardProps) {
  const answer = useAnswerQuestion();
  const { productSlug, productName, isHidden, answers } = question;
  return (
    <>
      <a href={`/san-pham/${productSlug}#hoi-dap`} target="_blank" className="text-[13px] text-link hover:underline">
        {productName}
      </a>
      <div className="mt-1">
        <Entry {...question} />
      </div>
      {answers.length > 0 && (
        <ul className="mt-2 flex flex-col gap-2 border-l-2 pl-3">
          {answers.map((entry) => (
            <li key={entry.id}>
              <Entry {...entry} />
            </li>
          ))}
        </ul>
      )}
      {isOpen && (
        <div className="mt-3">
          {!isListed && <p className="mb-2 text-buy">Câu này vừa rời danh sách, có thể người khác đã trả lời. Chữ bạn đang gõ vẫn còn đây.</p>}
          <QuestionForm
            label={`Trả lời ${question.authorName}`}
            placeholder="Khách nào xem sản phẩm cũng đọc được câu này"
            submitLabel="Gửi trả lời"
            onSend={async (content) => {
              await answer(question, content);
              onClose();
              toast.success(question.isStaff ? "Đã trả lời" : "Đã trả lời, khách nhận được thông báo");
            }}
            onCancel={onClose}
          />
        </div>
      )}
      {!isOpen && !isHidden && (
        <Button size="sm" variant="outline" className="mt-3" onClick={onOpen}>
          Trả lời
        </Button>
      )}
    </>
  );
}

function Entry({ id, authorName, isStaff, content, isHidden, createdAt }: Pick<AdminQuestion, "id" | "authorName" | "isStaff" | "content" | "isHidden" | "createdAt">) {
  const hide = useHideQuestion();
  return (
    <div className="flex items-start gap-3">
      <div className={cn("min-w-0 flex-1", isHidden && "text-muted-foreground")}>
        <p className="flex flex-wrap items-baseline gap-x-2 text-[13px]">
          <b className="text-sm">{authorName}</b>
          {isStaff && <span className="text-primary">Nhân viên</span>}
          <time dateTime={createdAt} className="text-muted-foreground tabular-nums">
            {formatDateTime(createdAt)}
          </time>
          {isHidden && <b className="font-medium text-buy">Đang ẩn</b>}
        </p>
        <p className="mt-0.5 wrap-anywhere whitespace-pre-line">{content}</p>
      </div>
      <Button variant="link" size="inline" className="text-[13px]" disabled={hide.isPending} onClick={() => hide.mutate({ id, isHidden: !isHidden })}>
        {isHidden ? "Hiện lại" : "Ẩn"}
      </Button>
    </div>
  );
}
