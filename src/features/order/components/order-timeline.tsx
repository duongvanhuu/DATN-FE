import { cn } from "cn";

import type { TimelineEntry } from "@/lib/api-types";
import { formatDateTime } from "@/lib/format";

/** Khách xin huỷ, xin trả hàng, được hoàn tiền: đơn vẫn ở bước cũ, nên nói chuyện vừa xảy ra chứ không nhắc lại tên bước. */
const isNoteOnly = (entry: TimelineEntry, older: TimelineEntry | undefined) => entry.note !== null && entry.status === older?.status;

/** Lịch sử đơn hoặc hành trình giao hàng, mới nhất ở trên như backend trả về. */
export function OrderTimeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="flex flex-col">
      {entries.map((entry, i) => (
        <li key={`${entry.at}-${entry.status}-${i}`} className="relative pb-3 pl-5 last:pb-0">
          {i < entries.length - 1 && <span aria-hidden="true" className="absolute top-2 bottom-0 left-[4px] w-px translate-y-1 bg-border" />}
          <span aria-hidden="true" className={cn("absolute top-1.5 left-0 size-[9px] rounded-full", i === 0 ? "bg-primary" : "bg-[#c9d1cd]")} />
          <span className={cn("flex flex-wrap justify-between gap-x-3", i === 0 && "font-medium")}>
            <span className="min-w-0 whitespace-pre-line">{isNoteOnly(entry, entries[i + 1]) ? entry.note : entry.label}</span>
            <time dateTime={entry.at} className="text-[13px] font-normal text-muted-foreground">
              {formatDateTime(entry.at)}
            </time>
          </span>
          {entry.note && !isNoteOnly(entry, entries[i + 1]) && <span className="block text-[13px] whitespace-pre-line text-muted-foreground">{entry.note}</span>}
        </li>
      ))}
    </ol>
  );
}
