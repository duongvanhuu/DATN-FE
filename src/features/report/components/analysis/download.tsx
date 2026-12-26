"use client";

import { Button } from "@/components/ui/button";
import { saveBlob } from "@/lib/files";

import { toExcelBlob } from "../../report-table";

/** @param text tạo bảng chữ lúc bấm, khỏi dựng sẵn mỗi lần vẽ */
export function Download({ name, text, disabled = false }: { name: string; text: () => string; disabled?: boolean }) {
  return (
    <Button variant="plain" size="sm" disabled={disabled} onClick={() => saveBlob(toExcelBlob(text()), `${name}.csv`)}>
      Tải bảng này
    </Button>
  );
}
