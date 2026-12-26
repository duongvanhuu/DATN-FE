import { describe, expect, it } from "vitest";

import { addDays, describePrevious, presetRange, rangeProblem } from "./period";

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
