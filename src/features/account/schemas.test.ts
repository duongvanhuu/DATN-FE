import { expect, it } from "vitest";

import { mfaCodeSchema, phone, profileSchema } from "./schemas";

it.each(["0912345678", "0912 345 678", "+84 912.345.678", "02838123456"])("nhận số điện thoại %s", (value) => {
  expect(phone.safeParse(value).success).toBe(true);
});

it.each(["912345678", "091234567", "091234567890", "09123abc78", ""])("không nhận số điện thoại %s", (value) => {
  expect(phone.safeParse(value).success).toBe(false);
});

it("ô để trống trong hồ sơ thì không gửi lên, không gửi chuỗi rỗng", () => {
  expect(profileSchema.parse({ fullName: " Nguyễn An ", phone: "", dateOfBirth: "" })).toEqual({ fullName: "Nguyễn An", phone: undefined, dateOfBirth: undefined });
});

it("mã trong ứng dụng phải là 6 số, mã dự phòng có cả chữ", () => {
  expect(mfaCodeSchema.safeParse({ method: "TOTP", code: "ABCD-1234" }).success).toBe(false);
  expect(mfaCodeSchema.safeParse({ method: "RECOVERY_CODE", code: "ABCD-1234" }).success).toBe(true);
});
