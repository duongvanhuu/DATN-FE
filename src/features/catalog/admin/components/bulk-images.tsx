"use client";

import { cn } from "cn";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { FileDrop } from "@/components/ui/file-drop";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import { ApiError } from "@/lib/api-client";
import type { ImageMatch } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";
import { useAfterSave } from "@/lib/use-after-save";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { type BulkImage, IMAGE_TYPES, imageProblem, splitBatches } from "../bulk-images";
import { attachImages, matchImages } from "../hooks";

/** Backend nhận tối đa ngần này tên một lần xem trước. */
const MAX_IMAGES = 1000;

const canSend = ({ state }: BulkImage) => state === "ready" || state === "failed";

/** Chọn cả thư mục ảnh, tên file là SKU. Xem trước ảnh nào vào món nào rồi mới tải lên. */
export function BulkImages() {
  const refresh = useAfterSave(["admin", "products"]);
  const [images, setImages] = useState<BulkImage[]>([]);
  const [isMatching, setMatching] = useState(false);
  const [progress, setProgress] = useState<{ sent: number; total: number } | null>(null);
  const [isStopping, setStopping] = useState(false);
  const stopAsked = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const [onlyProblems, setOnlyProblems] = useState(false);
  useLeaveWarning(progress !== null);

  const add = async (files: File[]) => {
    if (files.length === 0) return;
    setError(null);
    if (images.length + files.length > MAX_IMAGES) return setError("Mỗi lần chọn tối đa 1.000 ảnh.");
    const taken = new Set(images.map((image) => image.file.name));
    const added = files.map((file): BulkImage => {
      const problem = imageProblem(file, taken);
      taken.add(file.name);
      return { file, previewUrl: URL.createObjectURL(file), match: null, state: problem ? "refused" : "ready", message: problem };
    });
    const names = added.filter(canSend).map((image) => image.file.name);
    setMatching(true);
    try {
      const matches = new Map((names.length > 0 ? await matchImages(names) : []).map((match) => [match.name, match]));
      setImages([...images, ...added.map((image) => (image.state === "refused" ? image : withMatch(image, matches.get(image.file.name))))]);
    } catch (failure) {
      setError(messageOf(failure));
    } finally {
      setMatching(false);
    }
  };

  /** Gửi lần lượt từng lượt. Lượt nào hỏng cả thì dừng, các lượt sau còn nguyên để bấm gửi lại. */
  const send = async () => {
    const queue = images.filter(canSend);
    let sent = 0;
    stopAsked.current = false;
    setError(null);
    setProgress({ sent, total: queue.length });
    for (const batch of splitBatches(queue)) {
      const names = new Set(batch.map((image) => image.file.name));
      const update = (change: (image: BulkImage) => Partial<BulkImage>) => setImages((all) => all.map((image) => (names.has(image.file.name) && image.state !== "refused" ? { ...image, ...change(image) } : image)));
      update(() => ({ state: "sending", message: null }));
      try {
        const results = new Map((await attachImages(batch.map((image) => image.file))).results.map((result) => [result.key, result]));
        update(({ file }) => {
          const result = results.get(file.name);
          return result?.success ? { state: "done" } : { state: "failed", message: result?.message ?? "Chưa rõ kết quả, gửi lại được" };
        });
      } catch (failure) {
        update(() => ({ state: "failed", message: messageOf(failure) }));
        setError(messageOf(failure));
        break;
      }
      sent += batch.length;
      setProgress({ sent, total: queue.length });
      if (stopAsked.current) break;
    }
    setProgress(null);
    setStopping(false);
    await refresh();
  };

  const clear = () => {
    images.forEach((image) => URL.revokeObjectURL(image.previewUrl));
    setImages([]);
    setError(null);
    setOnlyProblems(false);
  };

  const sendable = images.filter(canSend).length;
  // Ảnh gửi rồi mà hỏng đã nằm trong số có vấn đề, không đếm thêm vào số chờ
  const waiting = images.filter((image) => image.state === "ready").length;
  const done = images.filter((image) => image.state === "done").length;
  const problems = images.filter((image) => image.state === "refused" || image.state === "failed");
  const shown = onlyProblems ? problems : images;

  return (
    <div className="flex flex-col gap-3">
      <section className="rounded-lg bg-card p-4 md:p-5">
        <p className="mb-3 max-w-3xl">
          Đặt tên ảnh đúng bằng SKU: <code className="rounded-sm bg-muted px-1">RF14-10K.jpg</code>, ảnh thứ hai là <code className="rounded-sm bg-muted px-1">RF14-10K_2.jpg</code>. Ảnh được thêm vào cuối danh sách ảnh của sản phẩm, không thay ảnh cũ. SKU có dấu / thì gắn ở trang sửa sản phẩm.
        </p>
        <FileDrop accept={IMAGE_TYPES} multiple label="Ảnh sản phẩm" buttonLabel="Chọn ảnh" hint="JPG, PNG, WebP, mỗi ảnh tối đa 5MB. Chọn được nhiều ảnh một lần" disabled={progress !== null || isMatching} onFiles={(files) => void add(files)} />
      </section>
      <FormError>{error}</FormError>
      {isMatching && <div className="h-40 animate-pulse rounded-lg bg-card" />}
      {images.length > 0 && !isMatching && (
        <>
          <section className="rounded-lg bg-card p-4">
            {progress ? (
              <>
                <ProgressBar value={Math.round((progress.sent / progress.total) * 100)} label="Đang gắn ảnh" />
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="flex-1">
                    Đã gửi {formatNumber(progress.sent)} trên {formatNumber(progress.total)} ảnh. Đừng đóng trang này.
                  </span>
                  <Button
                    variant="plain"
                    disabled={isStopping}
                    onClick={() => {
                      stopAsked.current = true;
                      setStopping(true);
                    }}
                  >
                    {isStopping ? "Sẽ dừng sau lượt này" : "Dừng sau lượt này"}
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <p className="flex-1 basis-60" aria-live="polite">
                  <b className="font-medium">Đã chọn {formatNumber(images.length)} ảnh</b>
                  {done > 0 && `, đã gắn ${formatNumber(done)}`}
                  {waiting > 0 && `, chờ gắn ${formatNumber(waiting)}`}
                  {problems.length > 0 && <span className="text-buy">, {formatNumber(problems.length)} ảnh có vấn đề</span>}
                </p>
                {sendable > 0 && <Button onClick={() => void send()}>{sendable > waiting || done > 0 ? `Gửi tiếp ${formatNumber(sendable)} ảnh chưa gắn` : `Gắn ${formatNumber(sendable)} ảnh`}</Button>}
                <Button variant="plain" onClick={clear}>
                  {sendable > 0 ? "Bỏ hết" : "Chọn ảnh khác"}
                </Button>
              </div>
            )}
          </section>
          {problems.length > 0 && (
            <label className="flex w-fit items-center gap-2">
              <input type="checkbox" checked={onlyProblems} onChange={(e) => setOnlyProblems(e.target.checked)} className="size-4 accent-primary" />
              Chỉ xem ảnh có vấn đề
            </label>
          )}
          <Table>
            <thead>
              <tr>
                <th scope="col" className="w-16" />
                <th scope="col">Tên file</th>
                <th scope="col">Gắn vào</th>
                <th scope="col">Tình trạng</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((image, i) => (
                <ImageRow key={`${image.file.name}-${i}`} image={image} />
              ))}
            </tbody>
          </Table>
        </>
      )}
    </div>
  );
}

const STATE: Record<BulkImage["state"], string> = { ready: "Chờ gắn", sending: "Đang gửi", done: "Đã gắn", failed: "Chưa gắn được", refused: "Không gửi" };

function ImageRow({ image: { file, previewUrl, match, state, message } }: { image: BulkImage }) {
  return (
    <tr>
      <td className="pr-0!">
        {/* Ảnh còn nằm trong máy người dùng, bộ tối ưu ảnh của Next không đọc được */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={previewUrl} alt="" loading="lazy" className="size-11 rounded-sm border object-contain" />
      </td>
      <td className="min-w-36 break-all">{file.name}</td>
      <td className="min-w-44">
        {match?.sku && (
          <>
            <b className="font-medium">{match.sku}</b>
            <span className="block text-[13px] text-muted-foreground">
              {match.productName}
              {match.variantName && `, ${match.variantName}`}
            </span>
          </>
        )}
      </td>
      <td className={cn("min-w-40", (state === "refused" || state === "failed") && "text-buy", state === "done" && "text-primary")}>{message ?? STATE[state]}</td>
    </tr>
  );
}

const withMatch = (image: BulkImage, match: ImageMatch | undefined): BulkImage =>
  match?.sku ? { ...image, match } : { ...image, state: "refused", message: "Không có SKU nào như tên file này" };

const messageOf = (failure: unknown) => {
  if (failure instanceof ApiError) return failure.message;
  toast.error("Có lỗi ngoài dự kiến, hãy tải lại trang");
  throw failure;
};
