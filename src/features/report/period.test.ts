import { describe, expect, it } from "vitest";

import { addDays, compareOptions, describePrevious, presetRange, rangeProblem, resolveCompare, tooLongForDays } from "./period";

describe("presetRange", () => {
  it.each([
    ["hom-nay", "2026-12-25", "2026-12-25"],
    // 27/12/2026 là Chủ nhật, 28/12 là thứ Hai
    ["tuan-nay", "2026-12-27", "2026-12-21"],
    ["tuan-nay", "2026-12-28", "2026-12-28"],
    ["tuan-nay", "2027-01-01", "2026-12-28"],
    ["thang-nay", "2026-12-25", "2026-12-01"],
    ["quy-nay", "2026-12-25", "2026-10-01"],
    ["quy-nay", "2027-01-05", "2027-01-01"],
    ["quy-nay", "2026-09-30", "2026-07-01"],
    ["nam-nay", "2026-12-25", "2026-01-01"],
  ] as const)("%s seen on %s starts on %s", (preset, today, from) => {
    expect(presetRange(preset, today)).toEqual({ from, to: today });
  });
});

describe("rangeProblem", () => {
  const today = "2026-12-25";
  it("accepts exactly 1100 days and refuses one more", () => {
    expect(rangeProblem({ from: addDays(today, -1099), to: today }, today)).toBeNull();
    expect(rangeProblem({ from: addDays(today, -1100), to: today }, today)).toBe("Chọn tối đa 1100 ngày");
  });
  it.each([
    ["", "2026-12-01", "Chọn cả ngày đầu và ngày cuối"],
    ["abc", "2026-12-01", "Chọn cả ngày đầu và ngày cuối"],
    ["1999-12-31", "2000-01-02", "Năm phải từ 2000 trở đi"],
    ["2026-12-20", "2026-12-26", "Ngày cuối chưa tới"],
    ["2026-12-20", "2026-12-19", "Ngày cuối phải từ ngày đầu trở đi"],
  ])("refuses %s to %s", (from, to, message) => {
    expect(rangeProblem({ from, to }, today)).toBe(message);
  });
});

describe("describePrevious", () => {
  it("names the last day that counts, not the midnight after it", () => {
    expect(describePrevious({ previousFrom: "2026-10-01T17:00:00Z", previousTo: "2026-10-31T17:00:00Z" }, false)).toBe("02/10/2026 – 31/10/2026");
    expect(describePrevious({ previousFrom: "2026-10-30T17:00:00Z", previousTo: "2026-10-31T17:00:00Z" }, false)).toBe("31/10/2026");
  });
  it("says where it stops when the current period is still running", () => {
    expect(describePrevious({ previousFrom: "2026-11-30T17:00:00Z", previousTo: "2026-12-24T02:15:00Z" }, true)).toBe("01/12/2026 – 24/12/2026, tính tới 09:14 cho bằng hôm nay");
    expect(describePrevious({ previousFrom: "2026-12-23T17:00:00Z", previousTo: "2026-12-24T02:15:00Z" }, true)).toBe("24/12/2026, tính tới 09:14 cho bằng hôm nay");
  });
});

describe("compareOptions", () => {
  const usable = (from: string, to: string) => compareOptions({ from, to }).filter((option) => !option.isDisabled).map((option) => option.value);
  it("offers both for an ordinary range", () => {
    expect(usable("2026-12-01", "2026-12-27")).toEqual(["ky-truoc", "nam-truoc"]);
    expect(usable("2025-12-27", "2026-12-27")).toEqual(["ky-truoc", "nam-truoc"]);
  });
  it("locks last year when the range is longer than 366 days, even if the link asks for it", () => {
    const range = { from: "2025-01-01", to: "2026-12-27" };
    expect(compareOptions(range).map((option) => [option.value, option.isDisabled])).toEqual([
      ["ky-truoc", false],
      ["nam-truoc", true],
    ]);
    expect(resolveCompare(range, "nam-truoc")).toBe("ky-truoc");
  });
  it("offers a single choice when both mean the same days", () => {
    expect(compareOptions({ from: "2026-01-01", to: "2026-12-27" }).map((option) => option.value)).toEqual(["nam-truoc"]);
    expect(resolveCompare({ from: "2026-01-01", to: "2026-12-27" }, "ky-truoc")).toBe("nam-truoc");
    // Trong quý một thì kỳ trước là tháng 12 hay quý trước
    expect(usable("2026-01-01", "2026-03-31")).toEqual(["ky-truoc", "nam-truoc"]);
  });
});

it("draws day by day for up to 92 days", () => {
  expect(tooLongForDays({ from: "2026-10-01", to: "2026-12-31" })).toBe(false);
  expect(tooLongForDays({ from: "2026-09-30", to: "2026-12-31" })).toBe(true);
});
