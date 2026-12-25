"use client";

import { cn } from "cn";
import Link from "next/link";
import { useState } from "react";

import { useCan } from "@/features/account/hooks";
import { formatMoney, formatNumber } from "@/lib/format";

import { type TopBy, useTopProducts } from "../hooks";
import type { Range } from "../period";
import { Panel } from "./panel";
import { Choice } from "./period-picker";
import { ShareBar } from "./share-bar";

/** Con số đang dùng để xếp hạng, cũng là con số mà thanh ngang vẽ. */
const RANKED = "font-medium text-foreground";
const BY: Record<TopBy, string> = { revenue: "Doanh thu", quantity: "Số lượng" };

export function TopProducts({ range }: { range: Range }) {
  const [by, setBy] = useState<TopBy>("revenue");
  const canOpen = useCan("product.read");
  return (
    <Panel
      title="Bán chạy nhất"
      query={useTopProducts(range, by)}
      isEmpty={(products) => products.length === 0}
      empty="Chưa bán được món nào trong khoảng này."
      action={
        <span className="flex text-[13px]" role="group" aria-label="Xếp theo">
          {(["revenue", "quantity"] as const).map((key) => (
            <Choice key={key} isOn={by === key} onClick={() => setBy(key)} className="h-8">
              {BY[key]}
            </Choice>
          ))}
        </span>
      }
    >
      {(products) => {
        const valueOf = (product: (typeof products)[number]) => (by === "revenue" ? product.netRevenue : product.quantity);
        // Đang đợi danh sách xếp theo cách mới thì dòng đầu chưa chắc lớn nhất
        const largest = Math.max(...products.map(valueOf), 1);
        return (
          <ol className="flex flex-col gap-3.5">
            {products.map((product) => (
              <li key={product.productId}>
                <div className="flex flex-wrap justify-between gap-x-3">
                  {canOpen ? (
                    <Link href={`/admin/san-pham/${product.productId}`} className="min-w-0 flex-1 basis-48 hover:text-primary">
                      {product.name}
                    </Link>
                  ) : (
                    <span className="min-w-0 flex-1 basis-48">{product.name}</span>
                  )}
                  <span className="text-muted-foreground">
                    Đã bán <span className={cn(by === "quantity" && RANKED)}>{formatNumber(product.quantity)}</span>, <span className={cn(by === "revenue" && RANKED)}>{formatMoney(product.netRevenue)}</span>
                  </span>
                </div>
                <ShareBar percent={(valueOf(product) / largest) * 100} />
              </li>
            ))}
          </ol>
        );
      }}
    </Panel>
  );
}
