"use client";

import { cn } from "cn";
import Link from "next/link";

import { SectionHead } from "@/components/section-head";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/text-field";
import type { LoyaltyRules } from "@/lib/api-types";
import { formatDate, formatNumber } from "@/lib/format";

import { usePoints } from "../hooks";
import { earnText, entryLabel, signedPoints, spendText } from "../point-rules";

/** Số điểm đang có và từng lần cộng, trừ. */
export function PointsPanel({ rules }: { rules: LoyaltyRules }) {
  const { data, error, hasNextPage, fetchNextPage, isFetchingNextPage } = usePoints();
  if (error && !data) return <FormError>{error.message}</FormError>;
  if (!data) return <div className="h-96 animate-pulse rounded-lg bg-card" />;
  const { balance, lifetimeEarned, entries } = data;
  return (
    <div className="flex flex-col gap-3">
      <section className="flex flex-wrap items-center gap-x-8 gap-y-3 rounded-lg bg-card p-4 md:p-5">
        <p>
          <span className="block text-[13px] text-muted-foreground">Đang có</span>
          <b className="text-3xl leading-tight text-primary tabular-nums">{formatNumber(balance)}</b> điểm
        </p>
        <div className="min-w-0 flex-1 basis-72">
          <p>{earnText(rules)}</p>
          <p>{spendText(rules)} Chọn dùng điểm ở giỏ hàng.</p>
          {lifetimeEarned > 0 && <p className="text-[13px] text-muted-foreground">Bạn đã tích được tất cả {formatNumber(lifetimeEarned)} điểm.</p>}
        </div>
      </section>
      <section className="rounded-lg bg-card">
        <SectionHead title="Lịch sử" className="mx-4 pt-4 md:mx-5" />
        {entries.length === 0 ? (
          <p className="px-4 pb-4 text-muted-foreground md:px-5">Chưa có gì. Đơn đầu tiên hoàn thành thì điểm hiện ở đây.</p>
        ) : (
          <ul className="divide-y">
            {entries.map((entry) => (
              <li key={entry.id} className="flex items-start justify-between gap-4 px-4 py-3 md:px-5">
                <div className="min-w-0">
                  <p>
                    {entryLabel(entry)}{" "}
                    {entry.orderCode && (
                      <Link href={`/tai-khoan/don-hang/${entry.orderCode}`} className="text-link hover:underline">
                        {entry.orderCode}
                      </Link>
                    )}
                  </p>
                  {entry.note && <p className="text-[13px] wrap-anywhere">{entry.note}</p>}
                  <time dateTime={entry.createdAt} className="text-[13px] text-muted-foreground">
                    {formatDate(entry.createdAt)}
                  </time>
                </div>
                <p className="shrink-0 text-right tabular-nums">
                  <b className={cn(entry.points > 0 && "text-primary")}>{signedPoints(entry.points)}</b>
                  <span className="block text-[13px] text-muted-foreground">còn {formatNumber(entry.balanceAfter)}</span>
                </p>
              </li>
            ))}
          </ul>
        )}
        {hasNextPage && (
          <div className="border-t p-3 text-center">
            <Button variant="plain" size="sm" disabled={isFetchingNextPage} onClick={() => void fetchNextPage()}>
              Xem cũ hơn
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}
