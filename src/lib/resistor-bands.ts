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

/** Vạch thứ tư là sai số: nâu là 1%, vàng kim là 5%. */
const TOLERANCE = { precise: "#7A4520", usual: "#B8901F" };

/**
 * Bốn màu vạch của một trị số: "4,7 kΩ" ra vàng, tím, đỏ rồi tới vạch sai số.
 * Trả null khi không vẽ được: không phải điện trở chân cắm (điện trở dán không có vạch), hoặc trị số cần hơn hai chữ số.
 */
export function bandColors(productName: string, value: string): string[] | null {
  const match = /(\d+(?:,\d+)?) ?([kM]?)Ω/.exec(value);
  if (!match?.[1] || !/^điện trở(?!.*dán)/i.test(productName)) return null;
  const scale = { "": 1, k: 1e3, M: 1e6 }[match[2] ?? ""] ?? 1;
  let digits = Math.round(Number(match[1].replace(",", ".")) * scale * 100) / 100;
  let zeros = 0;
  while (digits >= 100) {
    digits /= 10;
    zeros++;
  }
  if (digits < 10 || !Number.isInteger(digits)) return null;
  const bands = [Math.floor(digits / 10), digits % 10, zeros].map((digit) => BANDS[digit]?.color);
  if (!bands.every((color) => color !== undefined)) return null;
  return [...bands, /sai số 1%/i.test(productName) ? TOLERANCE.precise : TOLERANCE.usual];
}
