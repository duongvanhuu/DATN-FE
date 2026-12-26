import { z } from "zod";

import { email, fullName, phone } from "@/features/account/schemas";
import type { CreateTicketRequest, TicketSummary } from "@/lib/api-types";

export type TicketStatus = TicketSummary["status"];
export type TicketType = TicketSummary["type"];

/** Trạng thái cho biết đang chờ ai, nên khách và nhân viên đọc cùng một chữ. */
export const TICKET_STATUS: Record<TicketStatus, string> = { OPEN: "Chờ trả lời", ANSWERED: "Đã trả lời", CLOSED: "Đã đóng" };
export const TICKET_STATUSES = ["OPEN", "ANSWERED", "CLOSED"] as const satisfies TicketStatus[];

export const TICKET_TYPE: Record<TicketType, string> = { QUESTION: "Câu hỏi", COMPLAINT: "Khiếu nại", PRIVACY: "Dữ liệu cá nhân" };

export const MAX_MESSAGE = 4000;
export const MAX_PHOTOS = 5;

const optional = z.literal("").transform(() => undefined);

export const ticketSchema = z.object({
  type: z.enum(["QUESTION", "COMPLAINT", "PRIVACY"]),
  orderCode: optional.or(z.string().trim().toUpperCase().max(20, "Mã đơn chưa đúng, ví dụ DH261225000001")),
  name: fullName,
  email,
  phone: optional.or(phone),
  subject: z.string().trim().min(1, "Ghi ngắn gọn bạn cần gì").max(200, "Dài quá 200 ký tự"),
  content: z.string().trim().min(1, "Viết nội dung cần hỏi").max(MAX_MESSAGE, `Dài quá ${MAX_MESSAGE} ký tự`),
}) satisfies z.ZodType<CreateTicketRequest>;
