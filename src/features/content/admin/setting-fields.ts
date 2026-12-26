type SettingField = { key: string; label: string; hint?: string; isNumber?: boolean; isOptional?: boolean };

/** Các ô trên trang cấu hình. Khoảng giá trị cho phép nằm ở `SettingKey` của backend, ở đây chỉ nhắc lại cho người nhập. */
export const SETTING_GROUPS: { title: string; description?: string; fields: SettingField[] }[] = [
  {
    title: "Cửa hàng",
    description: "Hiện ở đầu trang, chân trang, email và hoá đơn.",
    fields: [
      { key: "store.name", label: "Tên cửa hàng" },
      { key: "store.hotline", label: "Hotline" },
      { key: "store.email", label: "Email hỗ trợ" },
      { key: "store.tax_code", label: "Mã số thuế", isOptional: true },
      { key: "store.address", label: "Địa chỉ" },
    ],
  },
  {
    title: "Giao hàng và đơn hàng",
    fields: [
      { key: "shipping.free_threshold", label: "Miễn phí giao từ (đồng)", hint: "Để trống là không miễn phí", isNumber: true, isOptional: true },
      { key: "order.auto_complete_days", label: "Tự hoàn tất đơn sau (ngày)", hint: "Tính từ lúc giao xong, 1 tới 60", isNumber: true },
      { key: "order.payment_timeout_minutes", label: "Chờ trả qua VNPAY, MoMo (phút)", hint: "5 tới 1.440. Quá hạn thì huỷ đơn", isNumber: true },
      { key: "order.bank_transfer_timeout_hours", label: "Chờ chuyển khoản (giờ)", hint: "1 tới 168. Quá hạn thì huỷ đơn", isNumber: true },
      { key: "payment.momo_max_amount", label: "Mức tối đa một lần trả MoMo (đồng)", hint: "1.000 tới 50.000.000", isNumber: true },
    ],
  },
  {
    title: "Tài khoản nhận chuyển khoản",
    description: "Dùng để tạo mã QR cho khách. Để trống thì khách không chọn được chuyển khoản.",
    fields: [
      { key: "payment.bank_name", label: "Ngân hàng", isOptional: true },
      { key: "payment.bank_bin", label: "Mã ngân hàng (BIN)", hint: "6 số, ví dụ Vietcombank là 970436", isNumber: true, isOptional: true },
      { key: "payment.bank_account_number", label: "Số tài khoản", isOptional: true },
      { key: "payment.bank_account_name", label: "Tên chủ tài khoản", isOptional: true },
    ],
  },
  {
    title: "Tích điểm",
    description: "Khách đọc được cách tính ở trang điểm của họ. Điểm đã cộng thì giữ nguyên, đổi ở đây chỉ tính cho đơn sau.",
    fields: [
      { key: "loyalty.earn_amount", label: "Bao nhiêu tiền hàng được 1 điểm (đồng)", hint: "1.000 tới 100.000.000. Để trống là ngừng tích điểm", isNumber: true, isOptional: true },
      { key: "loyalty.point_value", label: "1 điểm giảm bao nhiêu (đồng)", hint: "1 tới 1.000.000", isNumber: true },
      { key: "loyalty.max_percent", label: "Điểm giảm tối đa (% tiền hàng)", hint: "0 tới 100. Đặt 0 là ngừng dùng điểm", isNumber: true },
    ],
  },
  {
    title: "Nhập Excel",
    fields: [
      { key: "import.max_rows", label: "Số dòng tối đa mỗi tệp", hint: "1 tới 5.000", isNumber: true },
      { key: "import.max_file_mb", label: "Dung lượng tối đa mỗi tệp (MB)", hint: "1 tới 5", isNumber: true },
    ],
  },
];

export const PAYMENT_METHODS = [
  { code: "COD", label: "Trả tiền khi nhận hàng" },
  { code: "BANK_TRANSFER", label: "Chuyển khoản" },
  { code: "VNPAY", label: "VNPAY" },
  { code: "MOMO", label: "MoMo" },
  { code: "CASH", label: "Tiền mặt tại cửa hàng" },
];

export const METHODS_KEY = "payment.methods";
