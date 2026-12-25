"use client";

import Link from "next/link";
import { useState } from "react";

import { buttonVariants } from "@/components/ui/button";

import { BANDS, formatOhms, readBands } from "./resistor-bands";

const FIELDS = [
  { label: "Vạch 1", min: 1, max: 9 }, // Không có điện trở nào bắt đầu bằng vạch đen
  { label: "Vạch 2", min: 0, max: 9 },
  { label: "Hệ số nhân", min: 0, max: 7 },
];
/** Chỗ vẽ ba vạch trên hình, vạch thứ tư là sai số nên để màu vàng kim cố định. */
const STRIPES = [
  { x: 58, y: 10, height: 64 },
  { x: 102, y: 17, height: 50 },
  { x: 136, y: 17, height: 50 },
];

/** Khách cầm con điện trở trên tay, chọn màu từng vạch thì ra trị số và link mua. `links` là các trị số cửa hàng có bán. */
export function ResistorReader({ links }: { links: { label: string; href: string }[] }) {
  const [bands, setBands] = useState<[number, number, number]>([1, 0, 3]);
  const value = formatOhms(readBands(...bands));
  const link = links.find(({ label }) => label === value);

  function change(position: number, digit: number) {
    setBands(([a, b, c]) => [position === 0 ? digit : a, position === 1 ? digit : b, position === 2 ? digit : c]);
  }

  return (
    <div id="vach-mau" className="flex scroll-mt-4 flex-col gap-2.5 bg-card px-3.5 pt-3 pb-3.5 sm:rounded-b-lg">
      <h3 className="text-[15px] font-bold">Đọc vạch màu điện trở</h3>
      <svg role="img" aria-label={`Điện trở có vạch ${bands.map((b) => BANDS[b]?.name.toLowerCase()).join(", ")}`} viewBox="0 0 300 84" className="mx-auto w-full max-w-[340px]">
        <path d="M0 39h300v6H0z" fill="#A9B0B3" />
        <path d="M62 10c14 0 16 7 28 7h120c12 0 14-7 28-7 16 0 24 14 24 32s-8 32-24 32c-14 0-16-7-28-7H90c-12 0-14 7-28 7-16 0-24-14-24-32s8-32 24-32z" fill="#EBD3A4" />
        {STRIPES.map(({ x, ...stripe }, i) => (
          <rect key={x} x={x} width={16} {...stripe} fill={BANDS[bands[i] ?? 0]?.color} />
        ))}
        <rect x={226} y={11} width={16} height={62} fill="#B8901F" />
      </svg>
      <div className="flex gap-1.5">
        {FIELDS.map(({ label, min, max }, i) => (
          <label key={label} className="min-w-0 flex-1 text-xs text-muted-foreground">
            {label}
            <select
              value={bands[i]}
              onChange={(e) => change(i, Number(e.target.value))}
              className="mt-0.5 block h-[34px] w-full rounded-md border border-input bg-card px-1 text-[13px] text-foreground max-sm:h-10"
            >
              {BANDS.slice(min, max + 1).map((band, offset) => (
                <option key={band.name} value={min + offset}>
                  {band.name}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <p aria-live="polite" className="flex items-baseline gap-2">
        <b className="text-2xl leading-tight">{value}</b>
        <span className="text-muted-foreground">sai số 5% (vàng kim)</span>
      </p>
      {link ? (
        <Link href={link.href} className={buttonVariants({ variant: "buy" })}>
          Mua điện trở {value}
        </Link>
      ) : (
        <p className="flex min-h-10 items-center justify-center rounded-md bg-muted px-3 text-center text-[13px] text-muted-foreground">Cửa hàng chưa bán lẻ trị số này</p>
      )}
      <ul aria-hidden="true" className="mt-auto grid grid-cols-5 gap-x-1.5 gap-y-1 pt-1 text-xs whitespace-nowrap text-muted-foreground">
        {BANDS.map((band, digit) => (
          <li key={band.name} className="flex items-center gap-1">
            <span className="size-3.5 shrink-0 border border-[#9aa39f]" style={{ backgroundColor: band.color }} />
            {digit} {band.name.toLowerCase()}
          </li>
        ))}
      </ul>
    </div>
  );
}
