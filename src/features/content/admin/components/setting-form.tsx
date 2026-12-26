"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { FormError, TextField } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import { ApiError } from "@/lib/api-client";
import { useAfterSave } from "@/lib/use-after-save";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { saveSettings, type Settings, settingsKey, useSettings } from "../hooks";
import { METHODS_KEY, PAYMENT_METHODS, SETTING_GROUPS } from "../setting-fields";

export function SettingForm() {
  const { data, error } = useSettings();
  if (error) return <FormError>{error.message}</FormError>;
  return data ? <Fields saved={data} /> : <div className="h-[60dvh] animate-pulse rounded-lg bg-card" />;
}

/**
 * Không dùng React Hook Form: tên cấu hình có dấu chấm (`store.name`), thư viện hiểu thành object lồng nhau.
 * Ở đây chỉ giữ những ô đã sửa, phần còn lại lấy thẳng từ bản đã lưu.
 */
function Fields({ saved }: { saved: Settings }) {
  const queryClient = useQueryClient();
  const afterSave = useAfterSave(settingsKey);
  const [edits, setEdits] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSaving, setSaving] = useState(false);
  const valueOf = (key: string) => edits[key] ?? saved[key] ?? "";
  const changed = Object.entries(edits).filter(([key, value]) => value.trim() !== (saved[key] ?? ""));
  useLeaveWarning(changed.length > 0 && !isSaving);
  const change = (key: string, value: string) => {
    setEdits({ ...edits, [key]: value });
    setErrors({ ...errors, [key]: "" });
  };

  const save = async () => {
    setSaving(true);
    try {
      const next = await saveSettings(Object.fromEntries(changed.map(([key, value]) => [key, value.trim() || null])));
      queryClient.setQueryData(settingsKey, next);
      setEdits({});
      setErrors({});
      toast.success("Đã lưu cấu hình");
      await afterSave();
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      const fields = Object.fromEntries(error.fields.map(({ field, message }) => [field, message]));
      setErrors(fields);
      toast.error(error.fields.length > 0 ? "Có ô chưa đúng, chưa lưu gì cả" : error.message);
    } finally {
      setSaving(false);
    }
  };

  const methods = valueOf(METHODS_KEY).split(",").filter(Boolean);
  const toggleMethod = (code: string, isOn: boolean) =>
    change(METHODS_KEY, PAYMENT_METHODS.map((method) => method.code).filter((c) => (c === code ? isOn : methods.includes(c))).join(","));

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void save();
      }}
      className="flex max-w-3xl flex-col gap-3"
    >
      {SETTING_GROUPS.map(({ title, description, fields }) => (
        <Section key={title} title={title} description={description}>
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map(({ key, label, hint, isNumber, isOptional }) => (
              <TextField
                key={key}
                label={label}
                hint={hint}
                required={!isOptional}
                inputMode={isNumber ? "numeric" : undefined}
                value={valueOf(key)}
                onChange={(e) => change(key, e.target.value)}
                error={errors[key] || undefined}
              />
            ))}
          </div>
        </Section>
      ))}
      <Section title="Cách thanh toán" description="Khách chỉ thấy những cách được tích ở đây.">
        <div className="flex flex-col gap-2.5">
          {PAYMENT_METHODS.map(({ code, label }) => (
            <label key={code} className="flex items-center gap-2">
              <input type="checkbox" checked={methods.includes(code)} onChange={(e) => toggleMethod(code, e.target.checked)} className="size-4 accent-primary" />
              {label}
            </label>
          ))}
          {errors[METHODS_KEY] && <p className="text-[13px] text-buy">{errors[METHODS_KEY]}</p>}
        </div>
      </Section>
      <div className="sticky bottom-0 flex items-center gap-3 border-t bg-background py-3">
        <Button type="submit" disabled={changed.length === 0 || isSaving}>
          Lưu cấu hình
        </Button>
        {changed.length > 0 && (
          <Button
            variant="plain"
            disabled={isSaving}
            onClick={() => {
              setEdits({});
              setErrors({});
            }}
          >
            Bỏ thay đổi
          </Button>
        )}
      </div>
    </form>
  );
}
