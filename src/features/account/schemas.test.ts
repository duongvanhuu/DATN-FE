import { expect, it } from "vitest";

import { companySchema, email, mfaCodeSchema, phone, profileSchema } from "./schemas";

it.each(["0912345678", "0912 345 678", "+84 912.345.678", "02838123456"])("nhận số điện thoại %s", (value) => {
  expect(phone.safeParse(value).success).toBe(true);
});

it.each(["912345678", "091234567", "091234567890", "09123abc78", ""])("không nhận số điện thoại %s", (value) => {
  expect(phone.safeParse(value).success).toBe(false);
});

it("ô để trống thì nhắc nhập, gõ sai mới báo chưa đúng", () => {
  expect(phone.safeParse("").error?.issues[0]?.message).toBe("Nhập số điện thoại");
  expect(phone.safeParse("0912").error?.issues[0]?.message).toBe("Số điện thoại chưa đúng, ví dụ 0912345678");
  expect(email.safeParse("  ").error?.issues[0]?.message).toBe("Nhập email");
  expect(email.safeParse("ten@").error?.issues[0]?.message).toBe("Email chưa đúng, ví dụ ten@gmail.com");
  expect(email.parse(" ten@gmail.com ")).toBe("ten@gmail.com");
});

it("ô để trống trong hồ sơ thì không gửi lên, không gửi chuỗi rỗng", () => {
  expect(profileSchema.parse({ fullName: " Nguyễn An ", phone: "", dateOfBirth: "" })).toEqual({ fullName: "Nguyễn An", phone: undefined, dateOfBirth: undefined });
});

it("mã trong ứng dụng phải là 6 số, mã dự phòng có cả chữ", () => {
  expect(mfaCodeSchema.safeParse({ method: "TOTP", code: "ABCD-1234" }).success).toBe(false);
  expect(mfaCodeSchema.safeParse({ method: "RECOVERY_CODE", code: "ABCD-1234" }).success).toBe(true);
});

it.each([
  ["0100000000", true],
  ["0100000000-001", true],
  ["001099012345", true],
  ["010000000", false],
  ["01000000001", false],
  ["001099012345-001", false],
])("mã số thuế %s: %s", (taxCode, isValid) => {
  expect(companySchema.shape.taxCode.safeParse(taxCode).success).toBe(isValid);
});

it("số điện thoại công ty để trống thì gửi null", () => {
  expect(companySchema.parse({ companyName: "Công ty A", taxCode: "0100000000", address: "1 Đường A", email: "a@example.com", phone: "" }).phone).toBeNull();
});
