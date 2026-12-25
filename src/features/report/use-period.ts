"use client";

import { parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";

import { todayInVietnam } from "@/lib/format";

import { type Preset, presetRange, PRESETS, type Range, rangeProblem } from "./period";

const params = {
  preset: parseAsStringLiteral(Object.keys(PRESETS) as Preset[]).withDefault("30-ngay"),
  from: parseAsString,
  to: parseAsString,
};

/** Khoảng ngày nằm trên URL, nên gửi link cho người khác là họ thấy đúng số đó. Có `tu` và `den` thì bỏ qua `ky`. */
export function usePeriod() {
  const [{ preset, from, to }, setUrl] = useQueryStates(params, { history: "push", urlKeys: { preset: "ky", from: "tu", to: "den" } });
  const today = todayInVietnam();
  const custom = from && to && !rangeProblem({ from, to }, today) ? { from, to } : null;
  return {
    today,
    preset: custom ? null : preset,
    range: custom ?? presetRange(preset, today),
    setPreset: (next: Preset) => void setUrl({ preset: next, from: null, to: null }),
    setCustom: (range: Range) => void setUrl({ preset: null, ...range }),
  };
}

export type Period = ReturnType<typeof usePeriod>;
