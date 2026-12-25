import { expect, it } from "vitest";

import type { ImportRow } from "@/lib/api-types";

import { checkExcelFile, rowResult, unchangedRows } from "./import-job";

const row = (action: ImportRow["action"], status: ImportRow["status"]): ImportRow => ({ rowNo: 2, productCode: null, sku: null, action, status, errors: [] });

it("says what a skipped row means in each mode", () => {
  expect(rowResult(row("SKIP", "PENDING"), "UPSERT")).toBe("Không đổi");
  expect(rowResult(row("SKIP", "PENDING"), "CREATE_ONLY")).toBe("Đã có, bỏ qua");
  expect(rowResult(row(null, "INVALID"), "UPSERT")).toBe("Lỗi");
  expect(rowResult(row("CREATE", "FAILED"), "UPSERT")).toBe("Lỗi");
  expect(rowResult(row("UPDATE", "DONE"), "UPSERT")).toBe("Cập nhật");
});

it("counts the rows nobody asked to change", () => {
  expect(unchangedRows({ totalRows: 420, errorRows: 9, createdCount: 380, updatedCount: 20 })).toBe(11);
});

it("stops files the backend would refuse anyway", () => {
  const file = (name: string, size = 10) => Object.defineProperty(new File([], name), "size", { value: size });
  expect(checkExcelFile([file("a.XLSX")])).toBeNull();
  expect(checkExcelFile([file("a.xls")])).toContain(".xlsx");
  expect(checkExcelFile([file("a.xlsx", 0)])).toContain("trống");
  expect(checkExcelFile([file("a.xlsx", 7.2 * 1024 * 1024)])).toContain("7,2MB");
  expect(checkExcelFile([file("a.xlsx"), file("b.xlsx")])).toContain("một file");
});
