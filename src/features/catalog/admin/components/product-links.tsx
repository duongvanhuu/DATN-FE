"use client";

import { ArrowUp, X } from "lucide-react";
import Link from "next/link";
import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { RemovableChip } from "@/components/ui/removable-chip";
import { Section } from "@/features/account/components/section";
import type { AdminProduct, ProductRelation, RelatedProduct } from "@/lib/api-types";

import { useSaveRelations, useSaveTags } from "../hooks";
import { moveUp, withRelated } from "../relations";
import { ProductSearch } from "./product-search";

const MAX_TAGS = 20;

/** Các mục có API riêng, nằm ngoài form sản phẩm và lưu ngay khi bấm. Sản phẩm phải được lưu lần đầu rồi mới có. */
export function ProductLinks({ product, canWrite }: { product: AdminProduct; canWrite: boolean }) {
  const { mutate, isPending, variables } = useSaveRelations(product.id);
  // Hai mục dùng chung một API. Món vừa chọn mà chưa lưu xong thì chưa có trong `product`, tính từ đó là lần lưu sau xoá mất món trước
  const related = { product, latest: isPending ? variables : product.relations, isPending, onSave: (next: ProductRelation[]) => mutate(next) };
  return (
    <fieldset disabled={!canWrite} className="mt-3 grid gap-3 lg:grid-cols-3 lg:items-start">
      <legend className="sr-only">Nhãn và hàng liên quan</legend>
      <Tags product={product} />
      <Related {...related} type="ALTERNATIVE" title="Hàng thay thế" note="Khách thấy ngay dưới giá khi món này hết hàng. Chỉ tính một chiều: món kia muốn trỏ lại thì sửa ở trang của nó." />
      <Related {...related} type="ACCESSORY" title="Phụ kiện đi kèm" note="Đồ khách thường cần thêm, như đế cắm cho IC." />
    </fieldset>
  );
}

function Tags({ product: { id, tags } }: { product: AdminProduct }) {
  const [typed, setTyped] = useState("");
  const { mutate, isPending } = useSaveTags(id);
  const add = (event: FormEvent) => {
    event.preventDefault();
    const tag = typed.trim();
    if (tag) mutate([...tags, tag], { onSuccess: () => setTyped("") });
  };
  return (
    <Section title="Nhãn" description="Khách bấm vào nhãn để xem mọi món cùng nhãn. Lưu ngay khi thêm hoặc bỏ.">
      {tags.length > 0 && (
        <ul className="mb-3 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <RemovableChip key={tag} label={tag} disabled={isPending} onRemove={() => mutate(tags.filter((other) => other !== tag))} />
          ))}
        </ul>
      )}
      {tags.length < MAX_TAGS && (
        <form onSubmit={add} className="flex gap-2">
          <input aria-label="Thêm nhãn" value={typed} onChange={(event) => setTyped(event.target.value)} maxLength={60} placeholder="Ví dụ: Bán chạy" className="h-10 min-w-0 flex-1 rounded-md border border-input px-3 text-base md:text-sm" />
          <Button type="submit" variant="outline" disabled={isPending || !typed.trim()}>
            Thêm
          </Button>
        </form>
      )}
    </Section>
  );
}

type RelatedProps = {
  product: AdminProduct;
  /** Danh sách mới nhất, tính cả lần lưu đang gửi */
  latest: ProductRelation[];
  isPending: boolean;
  onSave: (relations: ProductRelation[]) => void;
  type: RelatedProduct["type"];
  title: string;
  note: string;
};

function Related({ product: { id, relations }, latest, isPending, onSave, type, title, note }: RelatedProps) {
  const list = relations.filter((relation) => relation.type === type);
  const ids = latest.filter((relation) => relation.type === type).map((relation) => relation.relatedProductId);
  const save = (next: number[]) => onSave(withRelated(latest, type, next));
  const button = "inline-flex size-8 shrink-0 items-center justify-center rounded-md disabled:opacity-45";
  return (
    <Section title={title} description={note}>
      {list.length > 0 && (
        <ol className="mb-3 divide-y border-y">
          {list.map(({ relatedProductId, name, code }, index) => (
            <li key={relatedProductId} className="flex items-center gap-1 py-1.5">
              <span className="min-w-0 flex-1 leading-snug">
                <Link href={`/admin/san-pham/${relatedProductId}`} className="block truncate hover:text-primary hover:underline">
                  {name}
                </Link>
                <span className="text-[13px] text-muted-foreground">{code}</span>
              </span>
              <button type="button" aria-label={`Đưa ${name} lên trước`} disabled={isPending || index === 0} onClick={() => save(moveUp(ids, index))} className={`${button} hover:text-primary`}>
                <ArrowUp size={16} />
              </button>
              <button type="button" aria-label={`Bỏ ${name}`} disabled={isPending} onClick={() => save(ids.filter((other) => other !== relatedProductId))} className={`${button} hover:text-buy`}>
                <X size={16} />
              </button>
            </li>
          ))}
        </ol>
      )}
      <ProductSearch exclude={[id, ...ids]} onPick={(picked) => save([...ids, picked.id])} />
    </Section>
  );
}
