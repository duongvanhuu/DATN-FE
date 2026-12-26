"use client";

import { cn } from "cn";
import Link from "next/link";

import { Notice } from "@/components/notice";
import { Button, buttonVariants } from "@/components/ui/button";
import { FormError } from "@/components/ui/text-field";
import type { Notification } from "@/lib/api-types";
import { formatDateTime } from "@/lib/format";

import { useFreshUnreadCount, useMarkRead, useNotifications } from "../hooks";

export function NotificationList() {
  const { data: notifications, error, hasNextPage, fetchNextPage, isFetchingNextPage } = useNotifications();
  const unread = useFreshUnreadCount();
  const markRead = useMarkRead();
  if (error && !notifications) return <FormError>{error.message}</FormError>;
  if (!notifications) return <div className="h-96 animate-pulse rounded-lg bg-card" />;
  if (notifications.length === 0) {
    return (
      <Notice
        heading="h2"
        title="Chưa có thông báo nào"
        action={
          <Link href="/tai-khoan/don-hang" className={buttonVariants({ variant: "outline" })}>
            Xem đơn hàng
          </Link>
        }
      >
        Đơn được giao, tiền về hay cửa hàng trả lời bạn thì báo ở đây, cùng lúc với email.
      </Notice>
    );
  }
  return (
    <>
      <div className="stack-face">
        {unread > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2">
            <p>{unread} thông báo chưa đọc</p>
            <Button variant="plain" size="sm" disabled={markRead.isPending} onClick={() => markRead.mutate({ all: true })}>
              Đánh dấu đã đọc hết
            </Button>
          </div>
        )}
        <ul className="divide-y">
        {notifications.map((notification) => (
          <li key={notification.id}>
            <Row notification={notification} onRead={() => markRead.mutate({ ids: [notification.id] })} />
          </li>
        ))}
        </ul>
      </div>
      {hasNextPage && (
        <Button variant="plain" className="mt-3" disabled={isFetchingNextPage} onClick={() => void fetchNextPage()}>
          Xem cũ hơn
        </Button>
      )}
    </>
  );
}

function Row({ notification, onRead }: { notification: Notification; onRead: () => void }) {
  const { title, body, linkPath, readAt, createdAt } = notification;
  const isUnread = readAt === null;
  const read = () => {
    if (isUnread) onRead();
  };
  const className = cn("block w-full border-l-3 px-4 py-3 text-left hover:bg-primary-soft", isUnread ? "border-primary" : "border-transparent");
  const content = (
    <>
      <span className="flex flex-wrap items-baseline justify-between gap-x-3">
        <span className={cn(isUnread && "font-bold")}>
          {isUnread && <span className="sr-only">Chưa đọc: </span>}
          {title}
        </span>
        <time dateTime={createdAt} className="text-[13px] text-muted-foreground tabular-nums">
          {formatDateTime(createdAt)}
        </time>
      </span>
      {body && <span className="mt-0.5 block text-muted-foreground">{body}</span>}
    </>
  );
  // Đường dẫn do server viết sẵn, thêm loại thông báo mới không phải sửa chỗ này
  return linkPath ? (
    <Link href={linkPath} onClick={read} className={className}>
      {content}
    </Link>
  ) : (
    <button type="button" onClick={read} className={className}>
      {content}
    </button>
  );
}
