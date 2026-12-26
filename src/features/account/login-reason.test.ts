import { describe, expect, it } from "vitest";

import { loginReason } from "./login-reason";

describe("loginReason", () => {
  it("nói rõ tính năng khách định mở", () => {
    expect(loginReason("/tai-khoan/bom")?.text).toContain("danh sách linh kiện");
    expect(loginReason("/tai-khoan/bom/12")?.text).toContain("danh sách linh kiện");
    expect(loginReason("/tai-khoan/don-hang/DH001?tab=1")?.link?.href).toBe("/tra-cuu-don");
    expect(loginReason("/admin/don-hang")?.text).toContain("nhân viên");
  });

  it("trang tài khoản khác dùng câu chung", () => {
    expect(loginReason("/tai-khoan/dia-chi")?.text).toBe("Đăng nhập để vào trang tài khoản của bạn.");
    expect(loginReason("/tai-khoan")?.text).toBe("Đăng nhập để vào trang tài khoản của bạn.");
  });

  it("tự mở trang đăng nhập thì không có gì để giải thích", () => {
    expect(loginReason("/")).toBeNull();
    expect(loginReason("/gio-hang")).toBeNull();
    // Tên bắt đầu giống nhưng là trang khác
    expect(loginReason("/tai-khoan-khac")).toBeNull();
    expect(loginReason("/administrator")).toBeNull();
  });
});
