"use client";

import { Popover } from "@base-ui/react/popover";
import { useQuery } from "@tanstack/react-query";
import { cn } from "cn";
import { Bell } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/text-field";
import { meQuery } from "@/features/account/hooks";
import { formatDateTime } from "@/lib/format";

import { useMarkRead, useNotifications } from "../../hooks";

/** Chuông ở thanh trên của quản trị. Nhân viên không có trang thông báo riêng nên danh sách mở ngay tại chỗ. */
export function NotificationBell() {
  const [isOpen, setOpen] = useState(false);
  // Trang quản trị hay mở cả ngày, tin báo sáng sớm phải tự hiện số
  const unread = useQuery({ ...meQuery, refetchInterval: 60_000 }).data?.unreadNotifications ?? 0;
  return (
    <Popover.Root open={isOpen} onOpenChange={setOpen}>
      <Popover.Trigger className="ring-on-color relative inline-flex size-10 items-center justify-center rounded-md hover:bg-primary-dark">
        <Bell size={20} aria-hidden />
        <span className="sr-only">Thông báo{unread > 0 && `, ${unread} chưa đọc`}</span>
        {unread > 0 && (
          <span aria-hidden className="absolute top-0.5 right-0 min-w-[18px] rounded-full bg-highlight px-1 text-center text-xs leading-[18px] font-bold text-foreground">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={6} align="end" collisionPadding={8} className="z-50">
          <Popover.Popup className="pop-in max-h-[min(70vh,480px)] w-[min(22rem,calc(100vw-16px))] overflow-y-auto rounded-lg border bg-card text-sm text-foreground shadow-pop">
            <List unread={unread} onPick={() => setOpen(false)} />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

/** Chỉ dựng khi mở, nên danh sách chỉ tải lúc người dùng bấm chuông. */
function List({ unread, onPick }: { unread: number; onPick: () => void }) {
  const { data: notifications, error, hasNextPage, fetchNextPage, isFetchingNextPage } = useNotifications();
  const markRead = useMarkRead();
  return (
    <>
      <div className="flex min-h-12 items-center justify-between gap-3 border-b px-4">
        <Popover.Title className="font-medium">Thông báo</Popover.Title>
        {unread > 0 && (
          <Button variant="link" size="inline" className="min-h-8 text-[13px]" disabled={markRead.isPending} onClick={() => markRead.mutate({ all: true })}>
            Đánh dấu đã đọc hết
          </Button>
        )}
      </div>
      {error && !notifications ? (
        <div className="p-4">
          <FormError>{error.message}</FormError>
        </div>
      ) : !notifications ? (
        <div className="m-4 h-20 animate-pulse rounded-md bg-muted" />
      ) : notifications.length === 0 ? (
        <p className="p-4 text-muted-foreground">Chưa có thông báo nào. Mỗi sáng 8 giờ, nếu có món sắp hết thì chuông báo ở đây.</p>
      ) : (
        <ul className="divide-y">
          {notifications.map(({ id, title, body, linkPath, readAt, createdAt }) => {
            const isUnread = readAt === null;
            const pick = () => {
              if (isUnread) markRead.mutate({ ids: [id] });
              if (linkPath) onPick();
            };
            const className = cn("block w-full border-l-3 px-4 py-3 text-left -outline-offset-2 hover:bg-primary-soft", isUnread ? "border-primary" : "border-transparent");
            const content = (
              <>
                <span className={cn("block", isUnread && "font-bold")}>
                  {isUnread && <span className="sr-only">Chưa đọc: </span>}
                  {title}
                </span>
                {body && <span className="mt-0.5 block text-muted-foreground">{body}</span>}
                <time dateTime={createdAt} className="mt-0.5 block text-[13px] text-muted-foreground tabular-nums">
                  {formatDateTime(createdAt)}
                </time>
              </>
            );
            return (
              <li key={id}>
                {linkPath ? (
                  <Link href={linkPath} onClick={pick} className={className}>
                    {content}
                  </Link>
                ) : (
                  <button type="button" onClick={pick} className={className}>
                    {content}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {hasNextPage && (
        <Button variant="link" size="inline" className="min-h-10 w-full border-t" disabled={isFetchingNextPage} onClick={() => void fetchNextPage()}>
          Xem cũ hơn
        </Button>
      )}
    </>
  );
}
