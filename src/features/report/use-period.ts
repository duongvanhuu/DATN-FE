"use client";

import { parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";

import { todayInVietnam } from "@/lib/format";

import { type Compare, COMPARES, type Preset, presetRange, PRESETS, type Range, rangeProblem, resolveCompare } from "./period";

const params = {
  preset: parseAsStringLiteral(Object.keys(PRESETS) as Preset[]),
  from: parseAsString,
  to: parseAsString,
  compare: parseAsStringLiteral(Object.keys(COMPARES) as Compare[]).withDefault("ky-truoc"),
};

/**
 * Khoảng ngày và thứ đem ra so nằm trên URL, nên gửi link cho người khác là họ thấy đúng số đó. Có `tu` và `den` thì bỏ qua `ky`.
 * @param fallback kỳ hiện khi URL không ghi gì
 */
export function usePeriod(fallback: Preset = "thang-nay") {
  const [{ preset, from, to, compare }, setUrl] = useQueryStates(params, { history: "push", urlKeys: { preset: "ky", from: "tu", to: "den", compare: "so" } });
  const today = todayInVietnam();
  // Link gõ tay hay link cũ có thể mang khoảng không xem được: rơi về kỳ mặc định, nhưng phải nói vì sao
  const problem = from && to ? rangeProblem({ from, to }, today) : null;
  const custom = from && to && !problem ? { from, to } : null;
  const range = custom ?? presetRange(preset ?? fallback, today);
  return {
    today,
    preset: custom ? null : (preset ?? fallback),
    range,
    problem,
    compare: resolveCompare(range, compare),
    setPreset: (next: Preset) => void setUrl({ preset: next, from: null, to: null }),
    setCustom: (range: Range) => void setUrl({ preset: null, ...range }),
    setCompare: (next: Compare) => void setUrl({ compare: next }),
  };
}

export type Period = ReturnType<typeof usePeriod>;
