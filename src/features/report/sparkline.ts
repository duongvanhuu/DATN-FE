/** Toạ độ đường gấp khúc nhỏ trong một khung rộng × cao. Đáy là 0, đỉnh là số lớn nhất, nên đường nằm ngang sát đáy là không bán được gì. */
export function sparklinePoints(values: number[], width: number, height: number, pad = 2): string {
  const max = Math.max(...values, 1);
  const step = values.length > 1 ? (width - pad * 2) / (values.length - 1) : 0;
  return values.map((value, index) => `${round(pad + index * step)},${round(height - pad - (Math.max(value, 0) / max) * (height - pad * 2))}`).join(" ");
}

const round = (n: number) => Math.round(n * 10) / 10;
