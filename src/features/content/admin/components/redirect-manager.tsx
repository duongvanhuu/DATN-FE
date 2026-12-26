"use client";

import { cn } from "cn";
import { parseAsInteger, useQueryState } from "nuqs";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { Table } from "@/components/ui/table";
import { FormError, TextField } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import type { RedirectInput } from "@/lib/api-types";
import { formatDate } from "@/lib/format";
import { useApiSubmit } from "@/lib/use-api-submit";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { toPath } from "../../redirects";
import { useAddRedirect, useRedirects, useRemoveRedirect } from "../redirects";

export function RedirectManager() {
  const [page, setPage] = useQueryState("trang", parseAsInteger.withDefault(1).withOptions({ history: "push" }));
  const { data, error, isPlaceholderData } = useRedirects(page);
  const remove = useRemoveRedirect();
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      <div>
        <FormError className="mb-3">{error?.message}</FormError>
        {!data && !error && <div className="h-96 animate-pulse rounded-lg bg-card" />}
        {data?.data.length === 0 && (
          <EmptyList meta={data.meta} onFirstPage={() => void setPage(null)} title="Chưa có link cũ nào">
            Đổi đường dẫn của sản phẩm hay danh mục đang bán thì link cũ tự hiện ở đây.
          </EmptyList>
        )}
        {data && data.data.length > 0 && (
          <div className={cn(isPlaceholderData && "opacity-60")}>
            <Table>
              <thead>
                <tr>
                  <th scope="col">Link cũ</th>
                  <th scope="col">Chuyển sang</th>
                  <th scope="col">Từ ngày</th>
                  <th scope="col" />
                </tr>
              </thead>
              <tbody>
                {data.data.map(({ oldPath, newPath, createdAt }) => (
                  <tr key={oldPath}>
                    <td className="min-w-40 wrap-anywhere">{oldPath}</td>
                    <td className="min-w-40 wrap-anywhere">
                      <a href={newPath} target="_blank" className="text-link hover:underline">
                        {newPath}
                      </a>
                    </td>
                    <td className="whitespace-nowrap text-muted-foreground tabular-nums">{formatDate(createdAt)}</td>
                    <td className="text-right">
                      <ConfirmButton
                        variant="plain"
                        size="sm"
                        aria-label={`Bỏ ${oldPath}`}
                        disabled={remove.isPending}
                        title="Bỏ chuyển hướng này?"
                        description={`Ai mở ${oldPath} sẽ thấy trang báo không tìm thấy, kể cả khách bấm từ Google.`}
                        confirmLabel="Bỏ chuyển hướng"
                        onConfirm={() => remove.mutate(oldPath)}
                      >
                        Bỏ
                      </ConfirmButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <Pager meta={data.meta} onPage={(next) => void setPage(next)} />
          </div>
        )}
      </div>
      <RedirectForm onDone={() => void setPage(null)} />
    </div>
  );
}

function RedirectForm({ onDone }: { onDone: () => void }) {
  const add = useAddRedirect();
  const { register, handleSubmit, setError, reset, formState } = useForm<RedirectInput>({ defaultValues: { oldPath: "", newPath: "" } });
  const { errors, isSubmitting, isDirty } = formState;
  useLeaveWarning(isDirty && !isSubmitting);
  const { formError, submit } = useApiSubmit(setError);
  const onSubmit = handleSubmit(({ oldPath, newPath }) =>
    submit(async () => {
      const added = await add({ oldPath: toPath(oldPath), newPath: toPath(newPath, window.location.origin) });
      toast.success(`Mở ${added.oldPath} giờ sẽ sang ${added.newPath}`);
      reset();
      onDone();
    }),
  );
  return (
    <Section title="Thêm link cũ" description="Đổi đường dẫn sản phẩm, danh mục thì hệ thống tự thêm. Ở đây dành cho link từ web cũ, hoặc trang đã xoá.">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <FormError>{formError}</FormError>
        <TextField label="Link cũ" placeholder="/bai-viet/dien-tro" autoComplete="off" required hint="Dán cả link cũng được. Link còn mở được trang thì không bị chuyển." error={errors.oldPath?.message} {...register("oldPath")} />
        <TextField label="Chuyển sang" placeholder="/danh-muc/dien-tro" autoComplete="off" required hint="Một trang của web này" error={errors.newPath?.message} {...register("newPath")} />
        <Button type="submit" className="self-start" disabled={isSubmitting}>
          Thêm
        </Button>
      </form>
    </Section>
  );
}
