"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import type { ApiError } from "@/lib/api-client";
import type { SpecDef } from "@/lib/api-types";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { categorySpecsQuery, saveCategorySpecs, useSpecDefinitions } from "../hooks";

/** Chọn thông số nào hiện sẵn khi thêm sản phẩm vào danh mục này. */
export function CategorySpecsForm({ categoryId, canWrite }: { categoryId: number; canWrite: boolean }) {
  const saved = useQuery(categorySpecsQuery(categoryId));
  const definitions = useSpecDefinitions();
  const error = saved.error ?? definitions.error;
  return (
    <Section title="Thông số của danh mục" description="Các ô này hiện sẵn khi thêm sản phẩm. Đánh dấu bắt buộc thì thiếu là không đăng bán được.">
      <FormError>{error?.message}</FormError>
      {saved.data && definitions.data && <SpecPicker key={JSON.stringify(saved.data)} categoryId={categoryId} initial={saved.data} definitions={definitions.data} canWrite={canWrite} />}
    </Section>
  );
}

function SpecPicker({ categoryId, initial, definitions, canWrite }: { categoryId: number; initial: SpecDef[]; definitions: SpecDef[]; canWrite: boolean }) {
  const queryClient = useQueryClient();
  const [rows, setRows] = useState(initial);
  const save = useMutation<SpecDef[], ApiError>({
    mutationFn: () => saveCategorySpecs(categoryId, rows.map((row, sortOrder) => ({ specId: row.id, isRequired: row.isRequired, sortOrder }))),
    onSuccess: (data) => {
      queryClient.setQueryData(categorySpecsQuery(categoryId).queryKey, data);
      toast.success("Đã lưu thông số của danh mục");
    },
    onError: (error) => toast.error(error.message),
  });
  const changed = rows.length !== initial.length || rows.some((row, i) => row.id !== initial[i].id || row.isRequired !== initial[i].isRequired);
  useLeaveWarning(changed && !save.isPending);
  const unused = definitions.filter((def) => !rows.some((row) => row.id === def.id));
  return (
    <fieldset disabled={!canWrite}>
      <ul className="divide-y">
        {rows.map((row) => (
          <li key={row.id} className="flex items-center gap-3 py-1.5">
            <span className="flex-1">
              {row.name}
              {row.unit && <span className="text-muted-foreground"> ({row.unit})</span>}
            </span>
            <label className="flex items-center gap-2 text-[13px]">
              <input
                type="checkbox"
                checked={row.isRequired}
                onChange={(e) => setRows(rows.map((r) => (r.id === row.id ? { ...r, isRequired: e.target.checked } : r)))}
                className="size-4 accent-primary"
              />
              Bắt buộc
            </label>
            <Button variant="link" size="inline" aria-label={`Bỏ ${row.name}`} onClick={() => setRows(rows.filter((r) => r.id !== row.id))}>
              Bỏ
            </Button>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap gap-2">
        <select
          aria-label="Thêm thông số"
          value=""
          onChange={(e) => {
            const added = definitions.find((def) => def.id === Number(e.target.value));
            if (added) setRows([...rows, { ...added, isRequired: false }]);
          }}
          className="h-10 rounded-md border border-input bg-card px-2.5"
        >
          <option value="">Thêm thông số</option>
          {unused.map((def) => (
            <option key={def.id} value={def.id}>
              {def.name}
            </option>
          ))}
        </select>
        <Button variant="outline" disabled={save.isPending} onClick={() => save.mutate()}>
          Lưu thông số
        </Button>
      </div>
    </fieldset>
  );
}
