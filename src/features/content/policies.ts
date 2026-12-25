import type { Policy } from "@/lib/api-types";

/** Đường dẫn tiếng Việt của từng loại chính sách: /chinh-sach/doi-tra */
export const POLICIES: { slug: string; type: Policy["type"]; label: string }[] = [
  { slug: "giao-hang", type: "SHIPPING", label: "Phí ship, thời gian giao" },
  { slug: "thanh-toan", type: "PAYMENT", label: "Cách thanh toán" },
  { slug: "doi-tra", type: "RETURN", label: "Kiểm hàng, đổi trả" },
  { slug: "bao-hanh", type: "WARRANTY", label: "Bảo hành" },
  { slug: "bao-mat", type: "PRIVACY", label: "Bảo mật thông tin" },
  { slug: "dieu-khoan", type: "TERMS", label: "Điều khoản sử dụng" },
  { slug: "khieu-nai", type: "COMPLAINT", label: "Giải quyết khiếu nại" },
];
