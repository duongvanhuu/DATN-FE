"use client";

import { cn } from "cn";
import { parseAsStringLiteral, useQueryState } from "nuqs";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import { Table } from "@/components/ui/table";
import { FormError, TextField } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import type { Policy, PolicyInput } from "@/lib/api-types";
import { formatDateTime, fromVietnamTime } from "@/lib/format";
import { useAfterSave } from "@/lib/use-after-save";
import { useApiSubmit } from "@/lib/use-api-submit";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { POLICIES } from "../../policies";
import { policiesKey, publishPolicy, usePolicies } from "../hooks";
import { POLICY_STATE, policyVersions } from "../policy-versions";

export function PolicyManager() {
  const { data: policies, error, dataUpdatedAt } = usePolicies();
  const [slug, setSlug] = useQueryState("loai", parseAsStringLiteral(POLICIES.map((p) => p.slug)).withDefault("giao-hang"));
  if (error) return <FormError>{error.message}</FormError>;
  if (!policies) return <div className="h-[60dvh] animate-pulse rounded-lg bg-card" />;
  const selected = POLICIES.find((p) => p.slug === slug)!;
  const versions = policyVersions(policies, selected.type, new Date(dataUpdatedAt));
  return (
    <div className="grid gap-3 lg:grid-cols-[230px_minmax(0,1fr)] lg:items-start">
      <nav aria-label="Loại chính sách" className="rounded-lg bg-card py-1.5">
        {POLICIES.map((p) => (
          <button
            key={p.slug}
            type="button"
            aria-current={p.slug === slug ? "true" : undefined}
            data-leave={p.slug === slug ? undefined : true}
            onClick={() => void setSlug(p.slug)}
            className={cn("block w-full px-3.5 py-2 text-left hover:text-primary", p.slug === slug && "bg-primary-soft font-bold text-primary")}
          >
            {p.label}
          </button>
        ))}
      </nav>
      {/* Đăng xong thì có thêm phiên bản, key đổi và form mở lại với nội dung vừa đăng */}
      <PolicyEditor key={`${slug}-${versions.length}`} type={selected.type} versions={versions} />
    </div>
  );
}

type FormValues = Omit<PolicyInput, "effectiveFrom" | "type"> & { effectiveFrom: string };

function PolicyEditor({ type, versions }: { type: Policy["type"]; versions: ReturnType<typeof policyVersions> }) {
  const afterSave = useAfterSave(policiesKey);
  const latest = versions.at(0);
  const { register, handleSubmit, setError, control, reset, formState } = useForm<FormValues>({
    defaultValues: { title: latest?.title ?? "", contentHtml: latest?.contentHtml ?? "", effectiveFrom: "" },
  });
  const { errors, isSubmitting, isDirty } = formState;
  const { formError, submit } = useApiSubmit(setError);
  useLeaveWarning(isDirty && !isSubmitting);
  // Trình soạn thảo chỉ đọc nội dung lúc mở, nên chép bản cũ vào thì phải mở lại nó
  const [editorNumber, setEditorNumber] = useState(1);

  const onSubmit = handleSubmit(({ effectiveFrom, ...values }) =>
    submit(async () => {
      const saved = await publishPolicy({ ...values, type, effectiveFrom: effectiveFrom ? fromVietnamTime(effectiveFrom) : undefined });
      toast.success(effectiveFrom ? `Đã hẹn bản ${saved.version}, áp dụng từ ${formatDateTime(saved.effectiveFrom)}` : `Đã đăng bản ${saved.version}`);
      // Bản vừa đăng thành mốc mới, để rời trang không bị hỏi "chưa lưu"
      reset({ ...values, effectiveFrom: "" });
      await afterSave();
    }),
  );

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <Section
        title="Đăng phiên bản mới"
        description={
          type === "TERMS" || type === "PRIVACY"
            ? "Bản cũ được giữ nguyên vì khách đã đồng ý với đúng nội dung đó. Khách đăng ký mới phải đồng ý bản này."
            : "Bản cũ được giữ nguyên để tra lại khi có khiếu nại."
        }
      >
        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
          <FormError>{formError}</FormError>
          <TextField label="Tiêu đề" required error={errors.title?.message} {...register("title")} />
          <Controller
            control={control}
            name="contentHtml"
            render={({ field }) => <RichTextEditor key={editorNumber} label="Nội dung" value={field.value} onChange={field.onChange} error={errors.contentHtml?.message} />}
          />
          <TextField
            label="Áp dụng từ"
            type="datetime-local"
            className="max-w-xs"
            hint="Để trống thì áp dụng ngay. Tính theo giờ Việt Nam"
            error={errors.effectiveFrom?.message}
            {...register("effectiveFrom")}
          />
          <Button type="submit" disabled={isSubmitting} className="self-start">
            Đăng bản {(latest?.version ?? 0) + 1}
          </Button>
        </form>
      </Section>
      {versions.length > 0 && (
        <Table>
          <thead>
            <tr>
              <th scope="col">Phiên bản</th>
              <th scope="col">Tiêu đề</th>
              <th scope="col">Áp dụng từ</th>
              <th scope="col">Tình trạng</th>
              <th scope="col" />
            </tr>
          </thead>
          <tbody>
            {versions.map((policy) => (
              <tr key={policy.id}>
                <td>Bản {policy.version}</td>
                <td>{policy.title}</td>
                <td className="whitespace-nowrap">{formatDateTime(policy.effectiveFrom)}</td>
                <td className={cn("whitespace-nowrap", policy.state === "CURRENT" && "font-medium text-primary", policy.state === "OLD" && "text-muted-foreground")}>{POLICY_STATE[policy.state]}</td>
                <td className="text-right">
                  <Button
                    variant="plain"
                    size="sm"
                    aria-label={`Soạn từ bản ${policy.version}`}
                    data-leave
                    onClick={() => {
                      reset({ title: policy.title, contentHtml: policy.contentHtml, effectiveFrom: "" });
                      setEditorNumber(editorNumber + 1);
                    }}
                  >
                    Soạn từ bản này
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}
