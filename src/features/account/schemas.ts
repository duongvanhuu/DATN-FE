import { z } from "zod";

import type { LoginRequest, MfaVerificationRequest, PasswordResetRequest } from "@/lib/api-types";

// `satisfies` báo đỏ ngay khi backend đổi tên hoặc kiểu của một trường.
// Độ dài ở đây giống backend để khách thấy lỗi sớm; backend vẫn là nơi quyết định cuối cùng.

export const email = z.email("Email chưa đúng, ví dụ ten@gmail.com");
export const fullName = z.string().trim().min(1, "Nhập họ tên").max(120, "Họ tên dài quá 120 ký tự");
export const newPassword = z.string().min(8, "Mật khẩu cần ít nhất 8 ký tự").max(72, "Mật khẩu dài quá 72 ký tự");
export const emailCode = z.string().trim().regex(/^\d{6}$/, "Mã gồm 6 chữ số trong email");

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Nhập mật khẩu"),
}) satisfies z.ZodType<LoginRequest>;

export const registerSchema = z.object({
  fullName,
  email,
  verificationCode: emailCode,
  password: newPassword,
  accepted: z.literal(true, "Cần đồng ý để tạo tài khoản"),
});

export const passwordResetSchema = z.object({
  email,
  verificationCode: emailCode,
  newPassword,
}) satisfies z.ZodType<PasswordResetRequest>;

export const mfaCodeSchema = z.discriminatedUnion("method", [
  z.object({ method: z.literal("TOTP"), code: z.string().trim().regex(/^\d{6}$/, "Mã gồm 6 chữ số trong ứng dụng") }),
  z.object({ method: z.literal("RECOVERY_CODE"), code: z.string().trim().min(1, "Nhập một mã dự phòng") }),
]) satisfies z.ZodType<MfaVerificationRequest>;

/** Đăng nhập Google, Facebook lần đầu. Email đã được Google xác minh thì không cần mã. */
export const oauthProfileSchema = z.object({
  fullName,
  email,
  verificationCode: emailCode.optional(),
  accepted: z.literal(true, "Cần đồng ý để tạo tài khoản"),
});
