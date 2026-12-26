"use client";

import { parseAsStringLiteral, useQueryState } from "nuqs";

import { StatusTabs } from "@/components/ui/status-tabs";

import { usePeriod } from "../../use-period";
import { PeriodPicker } from "../period-picker";
import { CustomersTab } from "./customers-tab";
import { InventoryTab } from "./inventory-tab";
import { ProductsTab } from "./products-tab";
import { RevenueTab } from "./revenue-tab";

const TABS = { "doanh-thu": "Doanh thu", "san-pham": "Sản phẩm", "ton-kho": "Tồn kho", "don-khach": "Đơn và khách" } as const;
type Tab = keyof typeof TABS;
const KEYS = Object.keys(TABS) as Tab[];

export function Analysis() {
  const [tab, setTab] = useQueryState("tab", parseAsStringLiteral(KEYS).withDefault("doanh-thu").withOptions({ history: "push" }));
  // Trang này để nhìn xa: mở ra là cả năm, theo tháng
  const period = usePeriod("nam-nay");
  return (
    <div className="flex flex-col gap-3">
      <StatusTabs label="Phân tích theo" className="mb-0" tabs={KEYS.map((key) => ({ value: key, label: TABS[key] }))} current={tab} onChange={(next) => void setTab(next)} />
      {tab !== "ton-kho" && <PeriodPicker {...period} hasCompare={tab !== "don-khach"} />}
      {tab === "doanh-thu" && <RevenueTab period={period} />}
      {tab === "san-pham" && <ProductsTab period={period} />}
      {tab === "ton-kho" && <InventoryTab />}
      {tab === "don-khach" && <CustomersTab period={period} />}
    </div>
  );
}
