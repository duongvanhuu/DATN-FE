"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { type ReactNode, useEffect, useEffectEvent, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ConfirmButton, ConfirmDialog } from "@/components/ui/confirm-button";
import { FormError, SelectField, TextAreaField, TextField } from "@/components/ui/text-field";
import type { ApiError } from "@/lib/api-client";
import type { StockDoc, StockItem, Warehouse } from "@/lib/api-types";
import { formatMoney, formatNumber } from "@/lib/format";
import { useAfterSave } from "@/lib/use-after-save";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { cancelStockDoc, completeStockDoc, lookupItems, saveStockDoc, stockDocKey, useSuppliers, useWarehouses } from "../hooks";
import { checkDraft, difference, type DocErrors, DOC_TYPE, type Draft, fromApiError, type Line, linesToSend, parseCount, summarize, toInput, toLine } from "../stock-doc";
import { ItemSearch } from "./item-search";
import { costId, LineTable, quantityId } from "./line-table";
import { PasteLines } from "./paste-lines";

type Props = {
  /** Không có là phiếu mới, chưa lưu lần nào */
  doc?: StockDoc;
  initial: Draft;
  onCreated?: (doc: StockDoc) => void;
};

/**
 * Một màn cho cả bốn loại phiếu, khác nhau ở cột của bảng và ô bên phải.
 * Không dùng React Hook Form: phiếu kiểm kho tự lưu trong lúc người ta đang gõ dòng khác, mà form đó nạp lại là mất chỗ đang gõ.
 */
export function StockDocEditor({ doc, initial, onCreated }: Props) {
  const { type } = initial;
  const isStocktake = type === "STOCKTAKE";
  const queryClient = useQueryClient();
  const refresh = useAfterSave(["admin"]);
  const warehouses = (useWarehouses().data ?? []).filter((w) => w.isActive);
  const searchRef = useRef<HTMLInputElement>(null);

  const [draft, setDraft] = useState(initial);
  const [errors, setErrors] = useState<DocErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [savedBody, setSavedBody] = useState(() => (doc ? JSON.stringify(toInput(initial)) : null));
  const [wrongCell, setWrongCell] = useState<string | null>(null);
  const [lastScan, setLastScan] = useState("");
  const [isPasting, setPasting] = useState(false);
  const [isConfirming, setConfirming] = useState(false);
  const [onlyDifferent, setOnlyDifferent] = useState(false);

  const isDirty = doc ? JSON.stringify(toInput(draft)) !== savedBody : draft.lines.length > 0;

  const send = useMutation<StockDoc, ApiError, Draft>({
    mutationFn: (sent) => saveStockDoc(toInput(sent), doc?.id),
    // Gõ nhanh hai dòng liền thì lần lưu sau đợi lần trước, không tới nơi trước rồi bị bản cũ đè
    scope: { id: `stock-document-${doc?.id ?? "new"}` },
    onSuccess: (saved, sent) => {
      queryClient.setQueryData(stockDocKey(saved.id), saved);
      setSavedBody(JSON.stringify(toInput(sent)));
      const systemQty = new Map(saved.items.map((item) => [item.variantId, item.systemQty]));
      setDraft((current) => ({ ...current, lines: current.lines.map((line) => ({ ...line, systemQty: systemQty.get(line.variantId) ?? null })) }));
    },
    onError: (error, sent) => showApiError(error, linesToSend(sent)),
  });
  const finish = useMutation<StockDoc, ApiError, "complete" | "cancel">({
    mutationFn: (action) => (action === "complete" ? completeStockDoc(doc!.id) : cancelStockDoc(doc!.id)),
    onSuccess: async (done) => {
      toast.success(`${done.status === "COMPLETED" ? "Đã hoàn tất" : "Đã huỷ"} phiếu ${done.code}`);
      queryClient.setQueryData(stockDocKey(done.id), done);
      await refresh();
    },
    // Hoàn tất chạy trên bản đã lưu, nên số thứ tự là của phiếu đã lưu
    onError: (error) => showApiError(error, doc?.items ?? []),
  });
  const isBusy = finish.isPending || (send.isPending && (!isStocktake || !doc));
  useLeaveWarning(isDirty && !isBusy);

  // Đang gửi thì cả form bị khoá, trình duyệt không cho đặt con trỏ vào ô nào, nên phải đợi mở khoá
  useEffect(() => {
    if (!wrongCell || isBusy) return;
    const [variantId, field] = wrongCell.split(".");
    const cell = field ? document.getElementById(field === "unitCost" ? costId(Number(variantId)) : quantityId(Number(variantId))) : document.getElementsByName(wrongCell)[0];
    cell?.focus();
  }, [wrongCell, isBusy]);

  const showErrors = (found: DocErrors) => {
    setErrors(found);
    setWrongCell(Object.keys(found).at(0) ?? null);
  };
  const clearErrors = (keys: string[]) => {
    setErrors((current) => Object.fromEntries(Object.entries(current).filter(([key]) => !keys.includes(key))));
    setWrongCell(null);
    setFormError(null);
  };
  const showApiError = (error: ApiError, order: { variantId: number }[]) => {
    const found = fromApiError(error, order);
    showErrors(found);
    // Lỗi đã nằm ở từng ô thì chỉ cần chỉ chỗ, phiếu dài có khi ô sai đang ở ngoài màn hình
    setFormError(Object.keys(found).length > 0 ? `Có ${Object.keys(found).length} ô cần sửa. ${Object.values(found)[0]}` : error.message);
  };

  /** Trả `null` nếu chưa lưu được, lỗi đã hiện trên màn hình. */
  const save = async (next = draft): Promise<StockDoc | null> => {
    const found = checkDraft(next);
    setFormError(null);
    showErrors(found);
    if (Object.keys(found).length > 0) return null;
    try {
      const saved = await send.mutateAsync(next);
      if (!doc) onCreated?.(saved);
      return saved;
    } catch {
      return null; // onError đã hiện lỗi
    }
  };

  const saveDraft = async () => {
    const saved = await save();
    if (saved && doc) toast.success(`Đã lưu ${saved.code}`);
  };

  const askToComplete = async () => {
    if (!doc || isBusy) return;
    if (isDirty && !(await save())) return;
    setConfirming(true);
  };

  /** Đổi các dòng. Phiếu kiểm thì lưu luôn, vì tồn hệ thống được chụp lúc lưu: để lâu mới lưu mà có đơn bán thì lệch sai. */
  const setLines = (change: (lines: Line[]) => Line[], saveNow = isStocktake) => {
    const next = { ...draft, lines: change(draft.lines) };
    flushSync(() => setDraft(next));
    if (saveNow && next.lines.some((line) => line.quantity.trim())) void save(next);
  };

  const changeLine = (variantId: number, patch: Partial<Line>) => {
    clearErrors(Object.keys(patch).map((field) => `${variantId}.${field}`));
    setLines((lines) => lines.map((line) => (line.variantId === variantId ? { ...line, ...patch } : line)));
  };

  const pick = (item: StockItem) => {
    if (!draft.lines.some((line) => line.variantId === item.variantId)) setLines((lines) => [toLine(item), ...lines], false);
    clearErrors(["lines"]);
    setOnlyDifferent(false);
    document.getElementById(quantityId(item.variantId))?.focus();
  };

  /** Quét lại món đã có thì cộng một, vì một phiếu không có hai dòng cùng món. Kiểm kho thì đếm rồi gõ số, không cộng dồn. */
  const scan = (item: StockItem) => {
    if (isStocktake) return pick(item);
    const line = draft.lines.find((l) => l.variantId === item.variantId);
    const quantity = formatNumber((line ? (parseCount(line.quantity) ?? 0) : 0) + 1);
    if (line) changeLine(item.variantId, { quantity });
    else setLines((lines) => [toLine(item, quantity), ...lines]);
    clearErrors(["lines"]);
    setLastScan(`Đã quét ${item.sku}, số lượng ${quantity}`);
    searchRef.current?.focus();
  };

  const addPasted = (pasted: Line[]) => {
    const replaced = new Map(pasted.map((line) => [line.variantId, line]));
    setLines((lines) => [...pasted, ...lines.filter((line) => !replaced.has(line.variantId))]);
    setErrors({});
    setPasting(false);
  };

  const changeWarehouse = async (warehouseId: number) => {
    setHeader({ warehouseId, toWarehouseId: draft.toWarehouseId === warehouseId ? null : draft.toWarehouseId });
    // Tồn và kệ đang hiện là của kho cũ
    const items = await lookupItems(
      draft.lines.map((line) => line.sku),
      warehouseId,
    ).catch(() => []);
    const byId = new Map(items.map((item) => [item.variantId, item]));
    setDraft((current) => ({
      ...current,
      lines: current.lines.map((line) => ({ ...line, available: byId.get(line.variantId)?.available ?? 0, binLocation: byId.get(line.variantId)?.binLocation ?? null, systemQty: null })),
    }));
  };

  const setHeader = (patch: Partial<Draft>) => {
    setDraft((current) => ({ ...current, ...patch }));
    clearErrors(Object.keys(patch));
  };

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const isCommand = event.ctrlKey || event.metaKey;
    const isTyping = event.target instanceof HTMLElement && event.target.closest("input, textarea, select");
    if (event.key === "/" && !isTyping) {
      event.preventDefault();
      searchRef.current?.focus();
    } else if (isCommand && event.key === "s") {
      event.preventDefault();
      if (!isBusy) void saveDraft();
    } else if (isCommand && event.key === "Enter") {
      event.preventDefault();
      void askToComplete();
    }
  });
  useEffect(() => {
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);
  // Chuột chưa bấm gì đã quét được luôn. Phiếu mở từ danh sách sắp hết thì cũng vậy
  useEffect(() => searchRef.current?.focus({ preventScroll: true }), []);

  const total = summarize(draft);
  const different = draft.lines.filter((line) => difference(line));
  const warehouse = warehouses.find((w) => w.id === draft.warehouseId);
  const toWarehouse = warehouses.find((w) => w.id === draft.toWarehouseId);

  return (
    <fieldset disabled={isBusy} className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
      <div className="flex min-w-0 flex-col gap-3">
        <FormError>{formError}</FormError>
        <div className="rounded-lg bg-card p-3">
          <div className="flex flex-wrap gap-2">
            <div className="min-w-0 flex-[1_1_260px]">
              <ItemSearch inputRef={searchRef} label="Thêm món vào phiếu" warehouseId={draft.warehouseId} showStock={!isStocktake} onPick={pick} onScan={scan} />
            </div>
            <Button variant="plain" className="h-11" aria-expanded={isPasting} onClick={() => setPasting(!isPasting)}>
              Dán từ Excel
            </Button>
          </div>
          <p aria-live="polite" className="mt-1.5 text-[13px] text-muted-foreground">
            {errors.lines ? <span className="text-buy">{errors.lines}</span> : lastScan || HINT[type]}
          </p>
        </div>
        {isPasting && <PasteLines warehouseId={draft.warehouseId} withPrice={type === "PURCHASE"} onAdd={addPasted} onClose={() => setPasting(false)} />}
        {isStocktake && different.length > 0 && (
          <label className="flex items-center gap-2 px-1">
            <input type="checkbox" checked={onlyDifferent} onChange={(e) => setOnlyDifferent(e.target.checked)} className="size-4 accent-primary" />
            Chỉ xem {formatNumber(different.length)} món lệch
          </label>
        )}
        {draft.lines.length > 0 && (
          <LineTable type={type} lines={onlyDifferent ? different : draft.lines} errors={errors} onChange={changeLine} onRemove={(id) => setLines((lines) => lines.filter((line) => line.variantId !== id))} onDone={() => searchRef.current?.focus()} />
        )}
      </div>
      <aside className="flex flex-col gap-4 rounded-lg bg-card p-4 lg:sticky lg:top-3">
        <SelectField label={WAREHOUSE_LABEL[type]} name="warehouseId" required value={draft.warehouseId} onChange={(e) => void changeWarehouse(Number(e.target.value))} error={errors.warehouseId}>
          {/* Kho của phiếu cũ có thể đã tắt, vẫn phải hiện để biết mà đổi */}
          {!warehouse && <option value={draft.warehouseId}>{doc?.warehouseCode} (đã tắt)</option>}
          <WarehouseOptions warehouses={warehouses} />
        </SelectField>
        {type === "TRANSFER" && (
          <SelectField label="Kho nhận" name="toWarehouseId" required value={draft.toWarehouseId ?? ""} onChange={(e) => setHeader({ toWarehouseId: Number(e.target.value) || null })} error={errors.toWarehouseId}>
            <option value="">Chọn kho</option>
            <WarehouseOptions warehouses={warehouses.filter((w) => w.id !== draft.warehouseId)} />
          </SelectField>
        )}
        {type === "PURCHASE" && <PurchaseFields draft={draft} errors={errors} onChange={setHeader} supplierName={doc?.supplierName} />}
        <TextAreaField
          label={type === "DISPOSAL" ? "Lý do huỷ" : "Ghi chú"}
          name="note"
          required={type === "DISPOSAL"}
          rows={2}
          maxLength={500}
          value={draft.note}
          onChange={(e) => setHeader({ note: e.target.value })}
          error={errors.note}
        />
        <dl className="grid grid-cols-[1fr_auto] gap-y-1 border-t pt-3 [&_dd]:text-right [&_dd]:font-medium [&_dd]:tabular-nums">
          <dt>{isStocktake ? "Số món đã đếm" : "Số món"}</dt>
          <dd>{formatNumber(linesToSend(draft).length)}</dd>
          <dt>Tổng số lượng</dt>
          <dd>{formatNumber(total.pieces)}</dd>
          {type === "PURCHASE" && (
            <>
              <dt>Tổng tiền</dt>
              <dd className="text-lg font-bold">{formatMoney(total.amount)}</dd>
            </>
          )}
        </dl>
        <div className="flex flex-col gap-2">
          {doc && <Button onClick={() => void askToComplete()}>Hoàn tất {DOC_TYPE[type].toLowerCase()}</Button>}
          <Button variant={doc ? "plain" : "default"} disabled={!isDirty} onClick={() => void saveDraft()}>
            {doc && !isDirty ? "Đã lưu nháp" : "Lưu nháp"}
          </Button>
          <p className="text-[13px] text-muted-foreground">{doc ? "Phiếu nháp chưa đổi số tồn." : "Lưu nháp trước, xem lại rồi mới hoàn tất. Phiếu nháp chưa đổi số tồn."}</p>
          {doc && (
            <ConfirmButton variant="link" size="inline" className="self-start text-buy" title={`Huỷ phiếu ${doc.code}?`} description="Số tồn không đổi vì phiếu còn là nháp. Huỷ rồi thì không mở lại được." confirmLabel="Huỷ phiếu" onConfirm={() => finish.mutate("cancel")}>
              Huỷ phiếu này
            </ConfirmButton>
          )}
        </div>
      </aside>
      {doc && (
        <ConfirmDialog
          open={isConfirming}
          onClose={() => setConfirming(false)}
          title={`Hoàn tất phiếu ${doc.code}?`}
          description={
            <>
              {consequence(draft, warehouse, toWarehouse)} <b className="font-medium text-foreground">Hoàn tất rồi thì không sửa, không huỷ được.</b> Nếu sai thì phải lập phiếu kiểm kho để chỉnh.
            </>
          }
          confirmLabel={`Hoàn tất ${DOC_TYPE[type].toLowerCase()}`}
          onConfirm={() => finish.mutate("complete")}
        />
      )}
    </fieldset>
  );
}

const SCAN_HINT = (
  <>
    Quét lại món đã có thì cộng thêm 1. <span className="max-md:hidden">Bấm / để về ô này, Ctrl+S để lưu, Ctrl+Enter để hoàn tất.</span>
  </>
);
const HINT: Record<Draft["type"], ReactNode> = {
  PURCHASE: SCAN_HINT,
  TRANSFER: SCAN_HINT,
  DISPOSAL: SCAN_HINT,
  STOCKTAKE: "Quét, gõ số đếm được rồi Enter. Mỗi dòng tự lưu, lưu xong mới hiện số trên hệ thống.",
};

const WAREHOUSE_LABEL: Record<Draft["type"], string> = { PURCHASE: "Nhập vào kho", TRANSFER: "Kho gửi", STOCKTAKE: "Kiểm kho", DISPOSAL: "Lấy từ kho" };

const WarehouseOptions = ({ warehouses }: { warehouses: Warehouse[] }) =>
  warehouses.map((w) => (
    <option key={w.id} value={w.id}>
      {w.name}
    </option>
  ));

function PurchaseFields({ draft, errors, onChange, supplierName }: { draft: Draft; errors: DocErrors; onChange: (patch: Partial<Draft>) => void; supplierName: string | null | undefined }) {
  const { data: suppliers } = useSuppliers();
  const active = (suppliers ?? []).filter((s) => s.isActive);
  const isGone = suppliers && draft.supplierId !== null && !active.some((s) => s.id === draft.supplierId);
  return (
    <>
      <SelectField
        label="Nhà cung cấp"
        name="supplierId"
        required
        value={draft.supplierId ?? ""}
        onChange={(e) => onChange({ supplierId: Number(e.target.value) || null })}
        error={errors.supplierId}
        hint={suppliers && active.length === 0 ? "Chưa có nhà cung cấp nào đang dùng, thêm ở mục Nhà cung cấp" : undefined}
      >
        <option value="">Chọn nhà cung cấp</option>
        {isGone && <option value={draft.supplierId ?? ""}>{supplierName} (đã tắt)</option>}
        {active.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </SelectField>
      <TextField label="Số hoá đơn" name="supplierInvoice" maxLength={50} value={draft.supplierInvoice} onChange={(e) => onChange({ supplierInvoice: e.target.value })} error={errors.supplierInvoice} />
      <TextField label="Dự kiến hàng về" name="expectedAt" type="date" value={draft.expectedAt} onChange={(e) => onChange({ expectedAt: e.target.value })} error={errors.expectedAt} />
    </>
  );
}

/** Nói đúng chuyện sắp xảy ra với số tồn, kèm con số, để người bấm soát lại lần cuối. */
function consequence(draft: Draft, warehouse: Warehouse | undefined, toWarehouse: Warehouse | undefined) {
  const { pieces, missing, extra } = summarize(draft);
  const goods = `${formatNumber(pieces)} cái (${formatNumber(draft.lines.length)} món)`;
  switch (draft.type) {
    case "PURCHASE":
      return `Cộng ${goods} vào ${warehouse?.name} và tính lại giá vốn.`;
    case "TRANSFER":
      return `Chuyển ${goods} từ ${warehouse?.name} sang ${toWarehouse?.name}.`;
    case "DISPOSAL":
      return `Trừ ${goods} khỏi ${warehouse?.name}.`;
    case "STOCKTAKE": {
      const uncounted = draft.lines.length - linesToSend(draft).length;
      const result = missing + extra === 0 ? "Mọi món đều khớp, số tồn giữ nguyên." : `${missing + extra} món lệch: ${missing} thiếu, ${extra} thừa. Số tồn của các món đó đổi theo số đếm được.`;
      return uncounted === 0 ? result : `${result} ${uncounted} món chưa gõ số đếm thì không có trong phiếu.`;
    }
  }
}
