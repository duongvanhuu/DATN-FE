"use client";

import { useFieldArray, useFormContext } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Section } from "@/features/account/components/section";
import type { SpecDef } from "@/lib/api-types";

import { asNumber, type ProductFormValues } from "../product-form-values";

const INPUT = "h-10 w-full min-w-0 rounded-md border border-input bg-card px-2.5";

export function SpecSection({ definitions }: { definitions: SpecDef[] }) {
  const { control, formState } = useFormContext<ProductFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "specs", keyName: "key" });
  const unused = definitions.filter((def) => !fields.some((spec) => spec.specId === def.id));
  const message = formState.errors.specs?.message ?? formState.errors.specs?.root?.message;
  return (
    <Section title="Thông số kỹ thuật" description="Các ô hiện sẵn theo danh mục. Ô để trống thì không lưu.">
      {message && <p className="mb-2 text-buy">{message}</p>}
      <div className="grid gap-x-6 gap-y-2.5 xl:grid-cols-2">
        {fields.map((spec, i) => {
          const def = definitions.find((d) => d.id === spec.specId);
          return def && <SpecRow key={spec.key} index={i} def={def} onRemove={() => remove(i)} />;
        })}
      </div>
      <select
        aria-label="Thêm thông số khác"
        value=""
        onChange={(e) => append({ specId: Number(e.target.value), displayText: "", numMin: null, numMax: null })}
        className="mt-3 h-10 max-w-full rounded-md border border-input bg-card px-2.5"
      >
        <option value="">Thêm thông số khác</option>
        {unused.map((def) => (
          <option key={def.id} value={def.id}>
            {def.name}
            {def.unit && ` (${def.unit})`}
          </option>
        ))}
      </select>
    </Section>
  );
}

function SpecRow({ index, def, onRemove }: { index: number; def: SpecDef; onRemove: () => void }) {
  const { register, formState } = useFormContext<ProductFormValues>();
  const error = formState.errors.specs?.[index];
  const message = error?.displayText?.message ?? error?.numMin?.message ?? error?.numMax?.message ?? error?.specId?.message;
  return (
    <div>
      <div className="grid grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-2">
        <span>
          {def.name}
          {def.isRequired && <span className="text-buy"> *</span>}
        </span>
        <span className="flex items-center gap-2">
          {def.dataType === "TEXT" && <input aria-label={def.name} className={INPUT} {...register(`specs.${index}.displayText`)} />}
          {def.dataType === "BOOLEAN" && (
            <select aria-label={def.name} className={INPUT} {...register(`specs.${index}.displayText`)}>
              <option value="">Chưa rõ</option>
              <option>Có</option>
              <option>Không</option>
            </select>
          )}
          {(def.dataType === "NUMBER" || def.dataType === "RANGE") && <input type="number" step="any" aria-label={def.dataType === "RANGE" ? `${def.name}, từ` : def.name} className={INPUT} {...register(`specs.${index}.numMin`, asNumber)} />}
          {def.dataType === "RANGE" && (
            <>
              tới
              <input type="number" step="any" aria-label={`${def.name}, tới`} className={INPUT} {...register(`specs.${index}.numMax`, asNumber)} />
            </>
          )}
          {def.unit && <span className="shrink-0 text-muted-foreground">{def.unit}</span>}
        </span>
        <Button variant="link" size="inline" aria-label={`Bỏ ${def.name}`} onClick={onRemove}>
          Bỏ
        </Button>
      </div>
      {message && <p className="mt-1 text-[13px] text-buy">{message}</p>}
    </div>
  );
}
