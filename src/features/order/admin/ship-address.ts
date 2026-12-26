/**
 * Đơn chỉ trả về địa chỉ đã ghép một dòng: "số nhà, phường, tỉnh", người nhận khác người đặt thì thêm "tên, số điện thoại," ở đầu
 * (xem `OrderAddresses.oneLine` ở backend). Tách ngược lại để điền sẵn form đổi địa chỉ. Số nhà được phép có dấu phẩy.
 */
export function parseShipAddress(text: string) {
  const parts = text.split(", ");
  if (parts.length < 3) return null;
  const province = parts.pop()!;
  const ward = parts.pop()!;
  const hasRecipient = parts.length >= 3 && /^(\+84|0)\d{8,10}$/.test(parts[1]);
  const [recipientName, phone] = hasRecipient ? parts.splice(0, 2) : [undefined, undefined];
  return { recipientName, phone, street: parts.join(", "), ward, province };
}
