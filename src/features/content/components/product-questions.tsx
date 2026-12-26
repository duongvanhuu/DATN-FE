"use client";

import { cn } from "cn";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { SectionHead } from "@/components/section-head";
import { Button } from "@/components/ui/button";
import { Pager } from "@/components/ui/pager";
import { useMe } from "@/features/account/hooks";
import type { Question } from "@/lib/api-types";
import { formatDate } from "@/lib/format";
import { withReturnTo } from "@/lib/return-to";

import type { QuestionPage } from "../question-page";
import { useAskQuestion, useQuestions } from "../questions";
import { QuestionForm } from "./question-form";

type Props = {
  slug: string;
  /** Trang đầu đã có sẵn trong HTML để Google đọc được, trình duyệt hỏi lại sau. */
  initial: QuestionPage;
  /** Món đã ngừng bán thì chỉ còn đọc. */
  canAsk: boolean;
};

/** Hỏi đáp công khai của một sản phẩm. Ai cũng đọc được, đăng nhập thì hỏi và trả lời được. */
export function ProductQuestions({ slug, initial, canAsk }: Props) {
  const [page, setPage] = useState(1);
  const { data = initial, isPlaceholderData } = useQuestions(slug, page, initial);
  const ask = useAskQuestion(slug);
  const isSignedIn = useMe(false).data !== undefined;
  // "dismissed": vừa bấm Thôi, nút mở ô viết nhận lại tiêu điểm
  const [asking, setAsking] = useState<"closed" | "open" | "dismissed">("closed");
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  if (!canAsk && data.meta.totalItems === 0) return null;

  const isEmpty = data.meta.totalItems === 0;
  const loginHref = withReturnTo("/dang-nhap", `/san-pham/${slug}#hoi-dap`);
  // Chưa ai hỏi thì cả mục chỉ là một dòng, khách bấm mới mở ô viết
  if (isEmpty && asking !== "open") {
    return (
      <section id="hoi-dap" className="flex flex-wrap items-center gap-x-3 gap-y-1 bg-card px-4 py-3">
        <h2 className="text-[17px] leading-6 font-bold">Hỏi đáp</h2>
        <p className="text-muted-foreground">Chưa có ai hỏi món này.</p>
        {isSignedIn ? (
          <Button variant="outline" size="sm" className="ml-auto max-md:h-10" autoFocus={asking === "dismissed"} onClick={() => setAsking("open")}>
            Đặt câu hỏi
          </Button>
        ) : (
          <Link href={loginHref} className="ml-auto inline-flex min-h-8 items-center font-medium text-link hover:underline max-md:min-h-10">
            Đăng nhập để hỏi
          </Link>
        )}
      </section>
    );
  }

  return (
    <section id="hoi-dap" className="bg-card px-4 py-4">
      <SectionHead title={data.meta.totalItems > 0 ? `Hỏi đáp (${data.meta.totalItems})` : "Hỏi đáp"} />
      <div className="mt-3">
        {!canAsk ? (
          <p className="text-muted-foreground">Mặt hàng này đã ngừng bán nên không nhận câu hỏi mới.</p>
        ) : isSignedIn ? (
          <QuestionForm
            label="Câu hỏi của bạn"
            placeholder="Ví dụ: chân này chịu được 5 V không?"
            submitLabel="Gửi câu hỏi"
            onSend={async (content) => {
              await ask({ content });
              setPage(1);
              setAsking("closed");
              toast.success("Đã gửi. Cửa hàng trả lời thì bạn nhận được thông báo");
            }}
            autoFocus={isEmpty}
            onCancel={isEmpty ? () => setAsking("dismissed") : undefined}
          />
        ) : (
          <p>
            <Link href={loginHref} className="font-medium text-link hover:underline">
              Đăng nhập
            </Link>{" "}
            để đặt câu hỏi.
          </p>
        )}
      </div>
      {data.data.length > 0 && (
        <ul className={cn("mt-4 divide-y border-t", isPlaceholderData && page > 1 && "opacity-60")}>
          {data.data.map((question) => (
            <li key={question.id} className="py-3">
              <Entry {...question} />
              {question.answers.length > 0 && (
                <ul className="mt-2 flex flex-col gap-2 border-l-2 border-primary-soft pl-3">
                  {question.answers.map((answer, index) => (
                    <li key={index}>
                      <Entry {...answer} />
                    </li>
                  ))}
                </ul>
              )}
              {canAsk &&
                isSignedIn &&
                (replyingTo === question.id ? (
                  <div className="mt-2">
                    <QuestionForm
                      label={`Trả lời ${question.authorName}`}
                      submitLabel="Gửi"
                      onSend={async (content) => {
                        await ask({ content, parentId: question.id });
                        setReplyingTo(null);
                      }}
                      onCancel={() => setReplyingTo(null)}
                    />
                  </div>
                ) : (
                  <Button variant="link" size="inline" className="mt-1 text-[13px] max-md:min-h-9" onClick={() => setReplyingTo(question.id)}>
                    Trả lời
                  </Button>
                ))}
            </li>
          ))}
        </ul>
      )}
      {data.meta.totalPages > 1 && <Pager meta={data.meta} onPage={setPage} />}
    </section>
  );
}

function Entry({ authorName, isStaff = false, content, createdAt }: Pick<Question, "authorName" | "content" | "createdAt"> & { isStaff?: boolean }) {
  return (
    <>
      <p className="flex flex-wrap items-baseline gap-x-2 text-[13px]">
        <b className={cn("text-sm", isStaff && "text-primary")}>{authorName}</b>
        {isStaff && <span className="rounded-sm bg-primary px-1.5 text-xs leading-[18px] text-white">Cửa hàng</span>}
        <time dateTime={createdAt} className="text-muted-foreground">
          {formatDate(createdAt)}
        </time>
      </p>
      <p className="mt-0.5 wrap-anywhere whitespace-pre-line">{content}</p>
    </>
  );
}
