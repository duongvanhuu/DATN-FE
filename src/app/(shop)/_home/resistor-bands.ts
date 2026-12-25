/** Màu theo thứ tự chữ số 0 đến 9 của bảng mã điện trở. */
export const BANDS = [
  { name: "Đen", color: "#1A1A1A" },
  { name: "Nâu", color: "#7A4520" },
  { name: "Đỏ", color: "#C8261B" },
  { name: "Cam", color: "#E8761E" },
  { name: "Vàng", color: "#F2C318" },
  { name: "Lục", color: "#2E8B3D" },
  { name: "Lam", color: "#2356B0" },
  { name: "Tím", color: "#7A3FA0" },
  { name: "Xám", color: "#7D8488" },
  { name: "Trắng", color: "#FFFFFF" },
];

const UNITS = [
  { ohms: 1e6, symbol: "MΩ" },
  { ohms: 1e3, symbol: "kΩ" },
  { ohms: 1, symbol: "Ω" },
];

/** Trị số của điện trở 4 vạch: hai vạch đầu là hai chữ số, vạch ba là số chữ số 0 thêm vào sau. */
export const readBands = (first: number, second: number, multiplier: number) => (first * 10 + second) * 10 ** multiplier;

/** 4700 → "4,7 kΩ", viết giống trị số trong dữ liệu sản phẩm để dò ra đúng món. */
export function formatOhms(ohms: number) {
  const unit = UNITS.find((u) => ohms >= u.ohms) ?? { ohms: 1, symbol: "Ω" };
  return `${String(Number((ohms / unit.ohms).toFixed(2))).replace(".", ",")} ${unit.symbol}`;
}
