"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { TextAreaField } from "@/components/ui/text-field";
import { ApiError } from "@/lib/api-client";

import { lookupItems } from "../hooks";
import { type Line, MAX_LINES, parsePasted, toLine } from "../stock-doc";

type Checked = { lines: Line[]; problems: string[] };

/** Chép cả bảng từ Excel vào phiếu. Xem trước rồi mới thêm, dòng nào không nhận ra thì kể rõ. */
export function PasteLines({ warehouseId, withPrice, onAdd, onClose }: { warehouseId: number; withPrice: boolean; onAdd: (lines: Line[]) => void; onClose: () => void }) {
  const [text, setText] = useState("");
  const [checked, setChecked] = useState<Checked | null>(null);
  const [isChecking, setChecking] = useState(false);

  const check = async () => {
    const { rows, problems } = parsePasted(text);
    if (rows.length > MAX_LINES) {
      toast.error("Một phiếu tối đa 1.000 món, hãy chia ra nhiều phiếu");
      return;
    }
    setChecking(true);
    try {
      const items = await lookupItems(rows.map((row) => row.code), warehouseId);
      const byCode = new Map(items.flatMap((item) => [item.sku, item.barcode].filter((code) => code !== null).map((code) => [code.toUpperCase(), item] as const)));
      const lines = new Map<number, Line>();
      for (const { code, quantity, unitCost } of rows) {
        const item = byCode.get(code.toUpperCase());
        if (!item) problems.push(`Không có SKU hay mã vạch nào là ${code}`);
        else if (lines.has(item.variantId)) problems.push(`${code} là cùng một món với dòng khác`);
        else lines.set(item.variantId, toLine(item, quantity, withPrice ? unitCost : ""));
      }
      setChecked({ lines: [...lines.values()], problems });
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      toast.error(error.message);
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="rounded-lg bg-card p-4">
      <TextAreaField
        label="Dán bảng chép từ Excel"
        required
        rows={6}
        autoFocus
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setChecked(null);
        }}
        hint={`Mỗi dòng một món: SKU, số lượng${withPrice ? ", giá nhập" : ""}. Món đã có trên phiếu thì thay bằng số vừa dán.`}
        className="[&_textarea]:font-mono"
      />
      {checked && (
        <div aria-live="polite" className="mt-3">
          <p className="font-medium">Nhận ra {checked.lines.length} món</p>
          {checked.problems.length > 0 && (
            <ul className="mt-1 max-h-40 overflow-y-auto text-buy">
              {checked.problems.map((problem) => (
                <li key={problem}>{problem}</li>
              ))}
            </ul>
          )}
        </div>
      )}
      <div className="mt-3 flex gap-2">
        {checked && checked.lines.length > 0 ? (
          <Button onClick={() => onAdd(checked.lines)}>Thêm {checked.lines.length} món vào phiếu</Button>
        ) : (
          <Button disabled={isChecking || !text.trim()} onClick={() => void check()}>
            Kiểm tra
          </Button>
        )}
        <Button variant="plain" onClick={onClose}>
          Đóng
        </Button>
      </div>
    </div>
  );
}
