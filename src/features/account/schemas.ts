import { z } from "zod";

import type { AddressInput, CompanyInput, EmailChangeRequest, InvoiceInput, LoginRequest, MeUpdate, MfaDisableRequest, MfaVerificationRequest, PasswordChangeRequest, PasswordResetRequest } from "@/lib/api-types";

// `satisfies` báo đỏ ngay khi backend đổi tên hoặc kiểu của một trường.
// Độ dài ở đây giống backend để khách thấy lỗi sớm; backend vẫn là nơi quyết định cuối cùng.

// Để trống thì nhắc nhập, gõ sai thì mới nói là chưa đúng
export const email = z.string().trim().min(1, "Nhập email").pipe(z.email("Email chưa đúng, ví dụ ten@gmail.com"));
export const fullName = z.string().trim().min(1, "Nhập họ tên").max(120, "Họ tên dài quá 120 ký tự");
export const newPassword = z.string().min(8, "Mật khẩu cần ít nhất 8 ký tự").max(72, "Mật khẩu dài quá 72 ký tự");
export const emailCode = z.string().trim().regex(/^\d{6}$/, "Mã gồm 6 chữ số trong email");

const currentPassword = z.string().min(1, "Nhập mật khẩu hiện tại");
/** Nhận cả 0912 345 678 và +84 912.345.678, backend tự bỏ dấu cách và đổi +84 thành 0. */
export const phone = z.string().trim().min(1, "Nhập số điện thoại").max(15, "Số điện thoại chưa đúng").regex(/^(\+84|0)(?:[\s.-]?\d){9,10}$/, "Số điện thoại chưa đúng, ví dụ 0912345678");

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

const appCode = z.string().trim().regex(/^\d{6}$/, "Mã gồm 6 chữ số trong ứng dụng");
const recoveryCode = z.string().trim().min(1, "Nhập một mã dự phòng");

export const mfaCodeSchema = z.discriminatedUnion("method", [
  z.object({ method: z.literal("TOTP"), code: appCode }),
  z.object({ method: z.literal("RECOVERY_CODE"), code: recoveryCode }),
]) satisfies z.ZodType<MfaVerificationRequest>;

/** Đăng nhập Google, Facebook lần đầu. Email đã được Google xác minh thì không cần mã. */
export const oauthProfileSchema = z.object({
  fullName,
  email,
  verificationCode: emailCode.optional(),
  accepted: z.literal(true, "Cần đồng ý để tạo tài khoản"),
});

/* Trang tài khoản */

export const profileSchema = z.object({
  fullName,
  // Ô để trống thì không gửi. Backend chưa cho xoá số điện thoại, ngày sinh đã lưu.
  phone: z.literal("").transform(() => undefined).or(phone),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(),
  dateOfBirth: z.literal("").transform(() => undefined).or(z.iso.date("Ngày sinh chưa đúng")),
}) satisfies z.ZodType<MeUpdate>;

export const emailChangeSchema = z.object({
  newEmail: email,
  verificationCode: emailCode,
  currentPassword,
}) satisfies z.ZodType<EmailChangeRequest>;

export const passwordChangeSchema = z.object({ currentPassword, newPassword }) satisfies z.ZodType<PasswordChangeRequest>;

export const mfaStartSchema = z.object({ currentPassword });
export const mfaConfirmSchema = z.object({ code: appCode });
export const mfaDisableSchema = z.object({ currentPassword, method: z.enum(["TOTP", "RECOVERY_CODE"]), code: recoveryCode }) satisfies z.ZodType<MfaDisableRequest>;

export const accountDeletionSchema = z.object({ verificationCode: emailCode });

export const addressSchema = z.object({
  recipientName: z.string().trim().min(1, "Nhập tên người nhận").max(120, "Tên dài quá 120 ký tự"),
  phone,
  provinceId: z.number().min(1, "Chọn tỉnh, thành phố"),
  wardId: z.number().min(1, "Chọn phường, xã"),
  street: z.string().trim().min(1, "Nhập số nhà, tên đường").max(255, "Địa chỉ dài quá 255 ký tự"),
  isDefault: z.boolean().optional(),
}) satisfies z.ZodType<AddressInput>;

/** Thông tin in trên hoá đơn. Dùng cả khi lưu sẵn ở hồ sơ lẫn khi đặt hàng. */
export const invoiceSchema = z.object({
  companyName: z.string().trim().min(1, "Nhập tên công ty").max(255, "Tên dài quá 255 ký tự"),
  taxCode: z.string().trim().min(1, "Nhập mã số thuế").regex(/^(\d{10}(-\d{3})?|\d{12})$/, "Mã số thuế gồm 10 hoặc 12 số, chi nhánh thêm gạch ngang và 3 số"),
  address: z.string().trim().min(1, "Nhập địa chỉ công ty").max(300, "Địa chỉ dài quá 300 ký tự"),
  email,
}) satisfies z.ZodType<InvoiceInput>;

export const companySchema = invoiceSchema.extend({
  phone: z.literal("").transform(() => null).or(phone),
}) satisfies z.ZodType<CompanyInput>;
