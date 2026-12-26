"use client";

import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";

import { Notice } from "@/components/notice";
import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import { usePermissions } from "@/features/account/admin/hooks";
import { useCan, useProvinces } from "@/features/account/hooks";
import type { AuditLog } from "@/lib/api-types";
import { formatDateTime } from "@/lib/format";

import { ACTIONS, type Change, describeChanges, ENTITY_TYPES, provinceKey } from "../audit-changes";
import { useAuditLogs } from "../hooks";

const params = { entityType: parseAsString, entityId: parseAsInteger, actorId: parseAsInteger };
const urlKeys = { entityType: "loai", entityId: "ma", actorId: "nguoi" };

export function AuditLogList() {
  const [filter, setFilter] = useQueryStates(params, { history: "push", urlKeys });
  const { data: logs, error, hasNextPage, fetchNextPage, isFetchingNextPage } = useAuditLogs({
    entityType: filter.entityType ?? undefined,
    entityId: filter.entityId ?? undefined,
    actorId: filter.actorId ?? undefined,
  });
  const permissions = usePermissions(useCan("user.manage")).data ?? [];
  const provinces = useProvinces().data ?? [];
  const words = Object.fromEntries([...permissions.map(({ code, name }) => [code, name]), ...provinces.map(({ id, name }) => [provinceKey(id), name])]);
  const isFiltered = Object.values(filter).some((value) => value !== null);
  if (error) return <FormError>{error.message}</FormError>;
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <select
          aria-label="Loại đối tượng"
          value={filter.entityType ?? ""}
          onChange={(e) => void setFilter({ entityType: e.target.value || null, entityId: null })}
          className="h-10 rounded-md border border-input bg-card px-2.5"
        >
          <option value="">Mọi thay đổi</option>
          {Object.entries(ENTITY_TYPES).map(([type, label]) => (
            <option key={type} value={type}>
              {label}
            </option>
          ))}
        </select>
        {isFiltered ? (
          <Button variant="link" size="inline" onClick={() => void setFilter(null)}>
            Bỏ lọc
          </Button>
        ) : (
          <span className="text-muted-foreground">Bấm vào tên hoặc đối tượng để chỉ xem của người đó, thứ đó.</span>
        )}
      </div>
      {!logs ? (
        <div className="h-96 animate-pulse rounded-lg bg-card" />
      ) : logs.length === 0 ? (
        <Notice heading="h2" title={isFiltered ? "Không có thay đổi nào khớp bộ lọc" : "Chưa có thay đổi nào được ghi lại"} />
      ) : (
        <Table>
          <thead>
            <tr>
              <th scope="col">Lúc</th>
              <th scope="col">Người làm</th>
              <th scope="col">Việc</th>
              <th scope="col">Thay đổi</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <LogRow
                key={log.id}
                log={log}
                words={words}
                onActor={() => void setFilter({ actorId: log.actorId })}
                onEntity={() => void setFilter({ entityType: log.entityType, entityId: log.entityId })}
              />
            ))}
          </tbody>
        </Table>
      )}
      {hasNextPage && (
        <Button variant="plain" className="mt-3" disabled={isFetchingNextPage} onClick={() => void fetchNextPage()}>
          Xem cũ hơn
        </Button>
      )}
    </>
  );
}

function LogRow({ log, words, onActor, onEntity }: { log: AuditLog; words: Record<string, string>; onActor: () => void; onEntity: () => void }) {
  return (
    <tr className="align-top">
      <td className="whitespace-nowrap tabular-nums">{formatDateTime(log.createdAt)}</td>
      <td className="whitespace-nowrap">
        {log.actorId === null ? (
          "Hệ thống"
        ) : (
          <Button variant="link" size="inline" onClick={onActor}>
            {log.actor ?? `Người dùng số ${log.actorId}`}
          </Button>
        )}
      </td>
      <td className="whitespace-nowrap">
        {ACTIONS[log.action] ?? log.action}
        {log.entityId !== null && (
          <Button variant="link" size="inline" className="block text-[13px]" onClick={onEntity}>
            {ENTITY_TYPES[log.entityType] ?? log.entityType} {log.entityName ?? `số ${log.entityId}`}
          </Button>
        )}
      </td>
      <td className="min-w-72">
        <ul>
          {describeChanges(log, words).map((change) => (
            <ChangeLine key={change.label} {...change} />
          ))}
        </ul>
      </td>
    </tr>
  );
}

const ChangeLine = ({ label, before, after }: Change) => (
  <li>
    <span className="text-muted-foreground">{label}: </span>
    {before && <del className="text-muted-foreground">{before}</del>}
    {before && after && " → "}
    {after ?? (before ? "" : "trống")}
  </li>
);
